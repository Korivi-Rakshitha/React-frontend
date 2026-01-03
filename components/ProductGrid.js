import ProductCard from './ProductCard'
import styles from '../styles/ProductGrid.module.css'

export default function ProductGrid({ products }) {
  if (!products || products.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No products found. Try adjusting your filters.</p>
      </div>
    )
  }

  return (
    <div className={styles.productGrid}>
      {products.map((product, index) => {
        // Add labels based on product characteristics
        let label = null
        if (index === 0) label = 'NEW'
        if (index === 2) label = 'BEST SELLER'
        if (product.price < 100 && index === 5) label = 'SALE'

        return (
          <ProductCard 
            key={product.id} 
            product={product}
            label={label}
          />
        )
      })}
    </div>
  )
}


