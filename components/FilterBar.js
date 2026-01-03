import styles from '../styles/FilterBar.module.css'

export default function FilterBar({ selectedFilters, onFilterClick, onClearAll }) {
  const filters = ['All Products', 'Bags & Backpacks', 'Accessories', 'Footwear', 'Under $100', 'Size M']

  return (
    <div className={styles.filterBar}>
      <div className={styles.filterButtons}>
        {filters.map(filter => (
          <button
            key={filter}
            className={`${styles.filterButton} ${
              selectedFilters.includes(filter) ? styles.active : ''
            }`}
            onClick={() => onFilterClick(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      {selectedFilters.length > 1 || (selectedFilters.length === 1 && !selectedFilters.includes('All Products')) ? (
        <button className={styles.clearAll} onClick={onClearAll}>
          Clear All
        </button>
      ) : null}
    </div>
  )
}


