import { useState } from 'react'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function formatCategory(category) {
  if (!category) return 'General'
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export default function ProductCard({ product, onEdit, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [prevImage, setPrevImage] = useState(product.image)

  if (product.image !== prevImage) {
    setPrevImage(product.image)
    setImageFailed(false)
  }

  const showImage = Boolean(product.image) && !imageFailed

  return (
    <article className="product-card">
      <div className="product-media">
        {showImage ? (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="product-placeholder" aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <span>No image</span>
          </div>
        )}

        {(product.isCustom || product.isEdited) && (
          <div className="card-badges">
            {product.isCustom ? (
              <span className="badge badge-manual">Manual</span>
            ) : (
              <span className="badge badge-edited">Edited</span>
            )}
          </div>
        )}
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{formatCategory(product.category)}</span>
          {product.rating !== null && (
            <span className="product-rating" title="Customer rating">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">
          {product.description || 'No description provided.'}
        </p>

        <div className="product-footer">
          <div className="product-pricing">
            <span className="product-price">{currencyFormatter.format(product.price)}</span>
            <span className={`product-stock ${product.stock === 0 ? 'out' : ''}`}>
              <span className="status-dot" aria-hidden="true" />
              {product.stock === 0 ? 'Out of stock' : `${product.stock} in stock`}
            </span>
          </div>

          <div className="product-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit(product)}
              aria-label={`Edit ${product.title}`}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-danger-hover"
              onClick={() => onDelete(product)}
              aria-label={`Delete ${product.title}`}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
