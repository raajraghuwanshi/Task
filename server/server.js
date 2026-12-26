import http from 'node:http'
import { renderProductIllustrationSvg } from './illustrations.js'
import { INITIAL_PRODUCTS } from './products.js'

const PORT = Number(process.env.PORT) || 3001

// Keep visual metadata for SVG card generation while serving clean JSON objects.
const visualMetaById = new Map(
  INITIAL_PRODUCTS.map((item) => [
    item.id,
    {
      color: item.color,
      symbol: item.symbol,
      category: item.category,
      title: item.title,
    },
  ]),
)

function cloneInitialProducts() {
  return INITIAL_PRODUCTS.map((item) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    category: item.category,
    description: item.description,
    stock: item.stock,
    rating: item.rating,
    image: item.image,
  }))
}

// In-memory array store (no database)
let products = cloneInitialProducts()

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  )
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

function sendJson(res, statusCode, payload) {
  setCorsHeaders(res)
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(payload))
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''

    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1_000_000) {
        req.destroy()
        reject(new Error('Request body too large'))
      }
    })

    req.on('end', () => {
      if (!raw.trim()) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error('Invalid JSON payload'))
      }
    })

    req.on('error', reject)
  })
}

function renderStickerSvg(id) {
  const product = products.find((item) => item.id === id)
  const meta = visualMetaById.get(id) ?? {
    color: '#ffe156',
    symbol: 'star',
    title: product?.title ?? 'Demo Product',
  }

  return renderProductIllustrationSvg({
    id,
    title: product?.title ?? meta.title,
    color: meta.color,
    symbol: meta.symbol,
  })
}

function validateProductInput(body, { partial = false } = {}) {
  const errors = []
  const cleaned = {}

  if (!partial || body.title !== undefined) {
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    if (!title) errors.push('title is required')
    else cleaned.title = title
  }

  if (!partial || body.price !== undefined) {
    const price = Number(body.price)
    if (body.price === '' || body.price === undefined || Number.isNaN(price) || price < 0) {
      errors.push('price must be a number >= 0')
    } else {
      cleaned.price = Number(price.toFixed(2))
    }
  }

  if (!partial || body.category !== undefined) {
    const category =
      typeof body.category === 'string'
        ? body.category.trim().toLowerCase().replace(/\s+/g, '-')
        : ''
    if (!category) errors.push('category is required')
    else cleaned.category = category
  }

  if (!partial || body.stock !== undefined) {
    const stock = Number(body.stock ?? 0)
    if (Number.isNaN(stock) || !Number.isInteger(stock) || stock < 0) {
      errors.push('stock must be a whole number >= 0')
    } else {
      cleaned.stock = stock
    }
  }

  if (body.description !== undefined) {
    cleaned.description = typeof body.description === 'string' ? body.description.trim() : ''
  } else if (!partial) {
    cleaned.description = ''
  }

  if (body.image !== undefined) {
    cleaned.image = typeof body.image === 'string' ? body.image.trim() : ''
  } else if (!partial) {
    cleaned.image = ''
  }

  if (body.rating !== undefined) {
    cleaned.rating =
      body.rating === null || body.rating === '' ? null : Number(body.rating)
  } else if (!partial) {
    cleaned.rating = null
  }

  return { cleaned, errors }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname
  const method = req.method || 'GET'

  if (method === 'OPTIONS') {
    setCorsHeaders(res)
    res.writeHead(204)
    res.end()
    return
  }

  // Root info
  if (method === 'GET' && pathname === '/') {
    sendJson(res, 200, {
      name: 'Funny Demo Products API',
      storage: 'in-memory JavaScript array (no database)',
      total: products.length,
      endpoints: [
        'GET /api/health',
        'GET /api/products',
        'GET /api/products?category=kitchen-chaos&search=toast',
        'GET /api/products/:id',
        'POST /api/products',
        'PUT /api/products/:id',
        'PATCH /api/products/:id',
        'DELETE /api/products/:id',
        'POST /api/products/reset',
        'GET /api/images/:id.svg',
      ],
    })
    return
  }

  // Health check
  if (method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { status: 'ok', count: products.length })
    return
  }

  // Serve flat funky SVG product images
  const imageMatch = pathname.match(/^\/api\/images\/([^/]+)\.svg$/)
  if (method === 'GET' && imageMatch) {
    const svg = renderStickerSvg(decodeURIComponent(imageMatch[1]))
    setCorsHeaders(res)
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    res.end(svg)
    return
  }

  // Reset array back to the 30 original funny products
  if (method === 'POST' && pathname === '/api/products/reset') {
    products = cloneInitialProducts()
    sendJson(res, 200, { products, total: products.length })
    return
  }

  // GET /api/products (optional ?category=... and ?search=...)
  if (method === 'GET' && pathname === '/api/products') {
    const category = (url.searchParams.get('category') || '').trim().toLowerCase()
    const search = (url.searchParams.get('search') || '').trim().toLowerCase()

    const filtered = products.filter((item) => {
      if (category && category !== 'all' && item.category !== category) {
        return false
      }
      if (!search) return true
      return (
        item.title.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search)
      )
    })

    sendJson(res, 200, { products: filtered, total: filtered.length })
    return
  }

  // POST /api/products
  if (method === 'POST' && pathname === '/api/products') {
    try {
      const body = await readJsonBody(req)
      const { cleaned, errors } = validateProductInput(body)

      if (errors.length > 0) {
        sendJson(res, 400, { error: 'Validation failed', details: errors })
        return
      }

      const newProduct = {
        id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...cleaned,
      }

      products.unshift(newProduct)
      sendJson(res, 201, newProduct)
    } catch (error) {
      sendJson(res, 400, { error: error.message })
    }
    return
  }

  // Single product routes: /api/products/:id
  const productMatch = pathname.match(/^\/api\/products\/([^/]+)$/)
  if (productMatch) {
    const id = decodeURIComponent(productMatch[1])
    const index = products.findIndex((item) => item.id === id)

    if (method === 'GET') {
      if (index === -1) {
        sendJson(res, 404, { error: 'Product not found' })
        return
      }
      sendJson(res, 200, products[index])
      return
    }

    if (method === 'PUT' || method === 'PATCH') {
      if (index === -1) {
        sendJson(res, 404, { error: 'Product not found' })
        return
      }

      try {
        const body = await readJsonBody(req)
        const { cleaned, errors } = validateProductInput(body, {
          partial: method === 'PATCH',
        })

        if (errors.length > 0) {
          sendJson(res, 400, { error: 'Validation failed', details: errors })
          return
        }

        products[index] = { ...products[index], ...cleaned }
        sendJson(res, 200, products[index])
      } catch (error) {
        sendJson(res, 400, { error: error.message })
      }
      return
    }

    if (method === 'DELETE') {
      if (index === -1) {
        sendJson(res, 404, { error: 'Product not found' })
        return
      }
      const [removed] = products.splice(index, 1)
      sendJson(res, 200, { deleted: removed, total: products.length })
      return
    }
  }

  sendJson(res, 404, { error: 'Route not found' })
})

server.listen(PORT, () => {
  console.log(`Demo products API running at http://localhost:${PORT}`)
  console.log(`Loaded ${products.length} products in memory (array store, no database)`)
})
