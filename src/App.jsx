import { useEffect, useMemo, useRef, useState } from 'react'
import { fetchProducts } from './api/productsApi'
import ProductCard from './components/ProductCard'
import ProductFormModal from './components/ProductFormModal'

const STORAGE_KEY = 'product_catalog_items_v4'

function readStoredProducts() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

function writeStoredProducts(products) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  } catch {
    // Ignore storage quota or privacy-mode errors so the UI keeps working
  }
}

function formatCategoryLabel(category) {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export default function App() {
  const [initialStored] = useState(() => readStoredProducts())
  const [products, setProducts] = useState(() => initialStored ?? [])
  const [status, setStatus] = useState(() =>
    initialStored !== null ? 'success' : 'loading',
  ) // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadToken, setReloadToken] = useState(0)
  const shouldFetchFromApiRef = useRef(initialStored === null)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const [modalState, setModalState] = useState({
    open: false,
    mode: 'add', // 'add' | 'edit'
    product: null,
  })

  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    if (!shouldFetchFromApiRef.current) return

    const controller = new AbortController()

    async function load() {
      try {
        const fetched = await fetchProducts({ signal: controller.signal })
        shouldFetchFromApiRef.current = false
        setProducts(fetched)
        writeStoredProducts(fetched)
        setErrorMessage('')
        setStatus('success')
        if (reloadToken > 0) {
          showToast('Reloaded products from API.')
        }
      } catch (error) {
        if (error.name === 'AbortError') return
        setErrorMessage(error.message || 'Unable to load products from the API.')
        setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [reloadToken])

  useEffect(() => {
    if (status === 'success') {
      writeStoredProducts(products)
    }
  }, [products, status])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  function showToast(message, undoAction = null) {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }

    setToast({ message, undoAction })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, undoAction ? 5000 : 3000)
  }

  function handleReloadFromApi() {
    const hasLocalChanges = products.some((item) => item.isCustom || item.isEdited)
    if (
      hasLocalChanges &&
      !window.confirm(
        'Reloading from the API will replace your saved edits and manually added products. Continue?',
      )
    ) {
      return
    }

    shouldFetchFromApiRef.current = true
    setStatus('loading')
    setErrorMessage('')
    setSelectedCategory('all')
    setSearchQuery('')
    setReloadToken((prev) => prev + 1)
  }

  function openAddModal() {
    setModalState({ open: true, mode: 'add', product: null })
  }

  function openEditModal(product) {
    setModalState({ open: true, mode: 'edit', product })
  }

  function closeModal() {
    setModalState((prev) => ({ ...prev, open: false, product: null }))
  }

  function handleSaveProduct(formData) {
    if (modalState.mode === 'add') {
      const newProduct = {
        ...formData,
        id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        rating: null,
        isCustom: true,
        isEdited: false,
      }

      setProducts((prev) => [newProduct, ...prev])
      setStatus('success')
      closeModal()
      showToast(`Added "${newProduct.title}".`)
      return
    }

    const editingId = modalState.product.id
    setProducts((prev) =>
      prev.map((item) =>
        item.id === editingId
          ? {
            ...item,
            ...formData,
            isEdited: !item.isCustom,
          }
          : item,
      ),
    )
    closeModal()
    showToast(`Updated "${formData.title}".`)
  }

  function handleDeleteProduct(product) {
    const index = products.findIndex((item) => item.id === product.id)
    if (index === -1) return

    setProducts((prev) => prev.filter((item) => item.id !== product.id))

    showToast(`Removed "${product.title}".`, () => {
      setProducts((prev) => {
        if (prev.some((item) => item.id === product.id)) return prev
        const next = [...prev]
        next.splice(Math.min(index, next.length), 0, product)
        return next
      })
      setToast(null)
    })
  }

  const categories = useMemo(() => {
    const unique = new Set(products.map((item) => item.category).filter(Boolean))
    return Array.from(unique).sort((a, b) => a.localeCompare(b))
  }, [products])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory
      if (!matchesCategory) return false

      if (!query) return true
      return (
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      )
    })
  }, [products, searchQuery, selectedCategory])

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'all'

  return (
    <div className="app-shell">
      <header className="page-header">
        <div className="header-copy">
          <div className="title-row">
            <img
              className="brand-icon"
              src="/app-icon.jpg"
              alt=""
              width="48"
              height="48"
              aria-hidden="true"
            />
            <h1>Products</h1>
            {status === 'success' && (
              <span className="count-tag">{products.length}</span>
            )}
          </div>
          <p className="page-subtitle">
            Fetched from the demo API (30 items) and saved locally in your browser
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReloadFromApi}
            disabled={status === 'loading'}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={status === 'loading' ? 'spin' : ''}
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
            Reload API
          </button>
          <button type="button" className="btn btn-primary" onClick={openAddModal}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add product
          </button>
        </div>
      </header>

      <section className="toolbar" aria-label="Search and filter products">
        <div className="toolbar-controls">
          <div className="search-wrap">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </div>

          <div className="select-wrap">
            <select
              className="category-select"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              aria-label="Filter by category"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {formatCategoryLabel(category)}
                </option>
              ))}
            </select>
            <svg
              className="select-chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        {status === 'success' && products.length > 0 && (
          <p className="results-meta">
            {hasActiveFilters
              ? `${filteredProducts.length} of ${products.length} shown`
              : `${products.length} saved locally`}
          </p>
        )}
      </section>

      <main>
        {status === 'loading' && (
          <div className="product-grid" aria-busy="true" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, index) => (
              <div className="skeleton-card" key={index}>
                <div className="skeleton-media skeleton" />
                <div className="skeleton-body">
                  <div className="skeleton-line short skeleton" />
                  <div className="skeleton-line skeleton" />
                  <div className="skeleton-line medium skeleton" />
                  <div className="skeleton-footer">
                    <div className="skeleton-price skeleton" />
                    <div className="skeleton-btn skeleton" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="state-panel" role="alert">
            <h2>Could not fetch products</h2>
            <p>{errorMessage}</p>
            <div className="state-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleReloadFromApi}
              >
                Try again
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={openAddModal}
              >
                Add product manually
              </button>
            </div>
          </div>
        )}

        {status === 'success' && filteredProducts.length === 0 && (
          <div className="state-panel">
            <h2>
              {hasActiveFilters ? 'No matching products' : 'No products yet'}
            </h2>
            <p>
              {hasActiveFilters
                ? 'Try adjusting your search query or category filter.'
                : 'Add a product manually or reload the sample catalog from the API.'}
            </p>
            <div className="state-actions">
              {hasActiveFilters ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                  }}
                >
                  Clear filters
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={openAddModal}
                >
                  Add product
                </button>
              )}
            </div>
          </div>
        )}

        {status === 'success' && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={openEditModal}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
        )}
      </main>

      {modalState.open && (
        <ProductFormModal
          mode={modalState.mode}
          product={modalState.product}
          categories={categories}
          onSave={handleSaveProduct}
          onClose={closeModal}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span>{toast.message}</span>
          {toast.undoAction && (
            <button
              type="button"
              className="toast-action"
              onClick={toast.undoAction}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  )
}
