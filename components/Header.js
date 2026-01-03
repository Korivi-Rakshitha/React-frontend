import styles from '../styles/Header.module.css'

export default function Header({ searchQuery, onSearchChange }) {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.logo}>NEONKICKS</div>
        <nav className={styles.nav}>
          <a href="#shop" className={styles.navLink}>Shop</a>
          <a href="#new-arrivals" className={styles.navLink}>New Arrivals</a>
          <a href="#brands" className={styles.navLink}>Brands</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
        </nav>
        <div className={styles.headerActions}>
          <div className={styles.searchContainer}>
            <input 
              type="text" 
              placeholder="Search products..." 
              className={styles.searchInput}
              value={searchQuery || ''}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <span className={styles.searchIcon} aria-hidden="true">⌕</span>
          </div>
          <button className={styles.iconButton} aria-label="User account">
            <span className={styles.icon} aria-hidden="true">👤</span>
          </button>
          <button className={styles.iconButton} aria-label="Shopping cart">
            <span className={styles.icon} aria-hidden="true">🛒</span>
            <span className={styles.cartBadge}>0</span>
          </button>
          <button className={styles.iconButton} aria-label="Shopping bag">
            <span className={styles.icon} aria-hidden="true">🛍️</span>
          </button>
        </div>
      </div>
    </header>
  )
}


