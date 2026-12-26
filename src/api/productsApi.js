const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/products'

function normalizeProduct(item) {
  return {
    id: String(item.id),
    title: item.title ?? 'Untitled product',
    price: Number(item.price) || 0,
    category: item.category ?? 'general',
    description: item.description ?? '',
    stock: Number.isFinite(Number(item.stock)) ? Number(item.stock) : 0,
    rating: typeof item.rating === 'number' ? item.rating : null,
    image: item.image || item.thumbnail || item.images?.[0] || '',
    isCustom: Boolean(item.isCustom),
    isEdited: Boolean(item.isEdited),
  }
}

export async function fetchProducts({ signal } = {}) {
  const response = await fetch(API_URL, { signal })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = await response.json()
  const list = Array.isArray(data?.products)
    ? data.products
    : Array.isArray(data)
      ? data
      : []

  return list.map(normalizeProduct)
}
