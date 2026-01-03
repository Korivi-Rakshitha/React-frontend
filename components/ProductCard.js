import styles from '../styles/ProductCard.module.css'

export default function ProductCard({ product, label }) {
  const rating = Math.round((product.rating?.rate || 4.5) * 10) / 10
  
  // Deterministic discount based on product ID to avoid hydration errors
  // Products with IDs that end in 2, 4, 6, 8, or 0 and price < 100 get discounts
  const productIdLastDigit = product.id % 10
  const hasDiscount = product.price < 100 && [2, 4, 6, 8, 0].includes(productIdLastDigit)
  const originalPrice = hasDiscount ? (product.price * 1.3).toFixed(2) : null

  // Use image URL directly from product data
  let imageUrl = product.image || ''
  
  // If no image URL, use a placeholder
  if (!imageUrl) {
    imageUrl = `https://via.placeholder.com/300x300?text=${encodeURIComponent(product.title?.substring(0, 20) || 'Product')}`
  }

  return (
    <div className={styles.productCard}>
      {label && (
        <span className={`${styles.label} ${styles[label.toLowerCase().replace(' ', '')]}`}>
          {label}
        </span>
      )}
      <div className={styles.imageContainer}>
        <img 
          src={imageUrl} 
          alt={product.title || 'Product image'}
          className={styles.productImage}
          loading="lazy"
          onError={(e) => {
            // Fallback image if original fails to load
            if (e.target.src !== `https://via.placeholder.com/300x300?text=${encodeURIComponent(product.title?.substring(0, 20) || 'Product')}`) {
              e.target.src = `https://via.placeholder.com/300x300?text=${encodeURIComponent(product.title?.substring(0, 20) || 'Product')}`
            }
          }}
        />
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productName}>{product.title}</h3>
        <p className={styles.productDescription}>
          {product.category ? product.category.charAt(0).toUpperCase() + product.category.slice(1) : 'Premium Quality'}
        </p>
        <div className={styles.priceContainer}>
          {originalPrice && (
            <span className={styles.originalPrice}>${originalPrice}</span>
          )}
          <span className={styles.price}>${product.price.toFixed(2)}</span>
        </div>
        <div className={styles.rating}>
          <span className={styles.stars}>
            {'★'.repeat(Math.floor(rating))}
            {'☆'.repeat(5 - Math.floor(rating))}
          </span>
          <span className={styles.ratingValue}>{rating}</span>
        </div>
      </div>
    </div>
  )
}


