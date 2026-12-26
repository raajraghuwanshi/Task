import { useEffect, useRef, useState } from 'react'

function getInitialValues(product) {
  if (!product) {
    return {
      title: '',
      price: '',
      category: '',
      stock: '1',
      image: '',
      description: '',
    }
  }

  return {
    title: product.title ?? '',
    price: String(product.price ?? ''),
    category: product.category ?? '',
    stock: String(product.stock ?? 0),
    image: product.image ?? '',
    description: product.description ?? '',
  }
}

function validate(values) {
  const errors = {}

  if (!values.title.trim()) {
    errors.title = 'Product title is required.'
  }

  const parsedPrice = Number(values.price)
  if (values.price === '' || Number.isNaN(parsedPrice) || parsedPrice < 0) {
    errors.price = 'Enter a valid price of 0 or more.'
  }

  if (!values.category.trim()) {
    errors.category = 'Category is required.'
  }

  const parsedStock = Number(values.stock)
  if (
    values.stock === '' ||
    Number.isNaN(parsedStock) ||
    !Number.isInteger(parsedStock) ||
    parsedStock < 0
  ) {
    errors.stock = 'Enter a whole number of 0 or more.'
  }

  const trimmedImage = values.image.trim()
  if (trimmedImage && !trimmedImage.startsWith('/')) {
    try {
      const url = new URL(trimmedImage)
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        errors.image = 'Use an http://, https://, or / relative image path.'
      }
    } catch {
      errors.image = 'Enter a valid image URL or / path.'
    }
  }

  return errors
}

export default function ProductFormModal({
  mode,
  product,
  categories,
  onSave,
  onClose,
}) {
  const [values, setValues] = useState(() => getInitialValues(product))
  const [errors, setErrors] = useState({})
  const [previewFailed, setPreviewFailed] = useState(false)
  const titleInputRef = useRef(null)

  const isEditing = mode === 'edit'

  useEffect(() => {
    titleInputRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (name === 'image') {
      setPreviewFailed(false)
    }

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSave({
      title: values.title.trim(),
      price: Number(Number(values.price).toFixed(2)),
      category: values.category.trim().toLowerCase().replace(/\s+/g, '-'),
      stock: Number(values.stock),
      image: values.image.trim(),
      description: values.description.trim(),
    })
  }

  const trimmedImage = values.image.trim()
  const showPreview = Boolean(trimmedImage) && !previewFailed

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="product-modal-title">
              {isEditing ? 'Edit product' : 'Add new product'}
            </h2>
            <p className="modal-subtitle">
              {isEditing
                ? 'Update details below to save changes locally'
                : 'Enter details to add this product to your catalog'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field form-span-2">
              <label htmlFor="product-title">Title</label>
              <input
                ref={titleInputRef}
                id="product-title"
                name="title"
                type="text"
                value={values.title}
                onChange={handleChange}
                placeholder="e.g. Ceramic Pour-Over Kettle"
                className={errors.title ? 'has-error' : ''}
              />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="product-price">Price (USD)</label>
              <input
                id="product-price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={values.price}
                onChange={handleChange}
                placeholder="0.00"
                className={errors.price ? 'has-error' : ''}
              />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="product-stock">Stock quantity</label>
              <input
                id="product-stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                value={values.stock}
                onChange={handleChange}
                placeholder="0"
                className={errors.stock ? 'has-error' : ''}
              />
              {errors.stock && <span className="field-error">{errors.stock}</span>}
            </div>

            <div className="form-field form-span-2">
              <label htmlFor="product-category">Category</label>
              <input
                id="product-category"
                name="category"
                type="text"
                list="product-category-options"
                value={values.category}
                onChange={handleChange}
                placeholder="Select or type a category"
                className={errors.category ? 'has-error' : ''}
              />
              <datalist id="product-category-options">
                {categories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
              {errors.category && (
                <span className="field-error">{errors.category}</span>
              )}
            </div>

            <div className="form-field form-span-2">
              <label htmlFor="product-image">
                Image URL <span className="optional-tag">Optional</span>
              </label>
              <div className="image-input-row">
                <input
                  id="product-image"
                  name="image"
                  type="url"
                  value={values.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product.jpg"
                  className={errors.image ? 'has-error' : ''}
                />
                <div className="image-preview">
                  {showPreview ? (
                    <img
                      src={trimmedImage}
                      alt="Preview"
                      onError={() => setPreviewFailed(true)}
                    />
                  ) : (
                    <span>—</span>
                  )}
                </div>
              </div>
              {errors.image && <span className="field-error">{errors.image}</span>}
            </div>

            <div className="form-field form-span-2">
              <label htmlFor="product-description">
                Description <span className="optional-tag">Optional</span>
              </label>
              <textarea
                id="product-description"
                name="description"
                rows="3"
                value={values.description}
                onChange={handleChange}
                placeholder="Short summary of the product..."
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save changes' : 'Add product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
