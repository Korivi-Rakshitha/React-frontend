import Head from 'next/head'
import { useState, useEffect, useCallback } from 'react'
import Header from '../components/Header'
import FilterBar from '../components/FilterBar'
import ProductGrid from '../components/ProductGrid'
import Footer from '../components/Footer'
import styles from '../styles/Home.module.css'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export default function Home({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts || [])
  const [filteredProducts, setFilteredProducts] = useState(initialProducts || [])
  const [selectedFilters, setSelectedFilters] = useState(['All Products'])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [displayCount, setDisplayCount] = useState(8)

  const filterProducts = useCallback(() => {
    let filtered = [...products]

    // Apply search filter first
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      )
    }

    // Apply category/price filters only if not searching or if filters are selected
    if (!searchQuery.trim() || selectedFilters.length > 1 || !selectedFilters.includes('All Products')) {
      if (selectedFilters.includes('All Products') && selectedFilters.length === 1 && !searchQuery.trim()) {
        setFilteredProducts(filtered)
        setDisplayCount(8)
        return
      }

      const categoryFilters = []
      const priceFilters = []

      if (selectedFilters.includes('Under $100')) {
        priceFilters.push(p => p.price < 100)
      }

      if (selectedFilters.includes('Bags & Backpacks')) {
        categoryFilters.push(p => 
          p.category === "men's clothing" || p.category === "women's clothing"
        )
      }

      if (selectedFilters.includes('Accessories')) {
        categoryFilters.push(p => 
          p.category === "jewelery" || p.category === "electronics"
        )
      }

      if (selectedFilters.includes('Footwear')) {
        categoryFilters.push(p => {
          const title = p.title.toLowerCase()
          return title.includes('shoe') || title.includes('boot') || title.includes('sneaker')
        })
      }

      // Apply category filters (OR logic - product matches any category)
      if (categoryFilters.length > 0) {
        filtered = filtered.filter(p => categoryFilters.some(filter => filter(p)))
      }

      // Apply price filters (AND logic)
      if (priceFilters.length > 0) {
        filtered = filtered.filter(p => priceFilters.every(filter => filter(p)))
      }
    }

    setFilteredProducts(filtered)
    setDisplayCount(8)
  }, [selectedFilters, products, searchQuery])

  useEffect(() => {
    filterProducts()
  }, [filterProducts])

  const handleFilterClick = (filter) => {
    if (filter === 'All Products') {
      setSelectedFilters(['All Products'])
    } else {
      setSelectedFilters(prev => {
        const newFilters = prev.filter(f => f !== 'All Products')
        if (newFilters.includes(filter)) {
          return newFilters.filter(f => f !== filter)
        } else {
          return [...newFilters, filter]
        }
      })
    }
  }

  const clearAllFilters = () => {
    setSelectedFilters(['All Products'])
    setSearchQuery('')
  }

  const handleSearchChange = (query) => {
    setSearchQuery(query)
    // Reset display count when searching
    if (query.trim()) {
      setDisplayCount(8)
    }
  }

  const loadMoreProducts = () => {
    setDisplayCount(prev => Math.min(prev + 8, filteredProducts.length))
  }

  const displayedProducts = filteredProducts.slice(0, displayCount)
  const hasMore = displayCount < filteredProducts.length

  return (
    <>
      <Head>
        <title>NEONKICKS - Discover Quality Fashion & Footwear | Modern Urban Explorer</title>
        <meta 
          name="description" 
          content="Discover the future of fashion at NEONKICKS. Curated collection of quality footwear, bags, accessories, and clothing for the modern urban explorer. Sustainable design, premium quality." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="fashion, footwear, bags, accessories, urban fashion, sustainable design, quality clothing" />
        <meta property="og:title" content="NEONKICKS - Discover Quality Fashion & Footwear" />
        <meta property="og:description" content="Curated collection of quality fashion for the modern urban explorer" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              "name": "NEONKICKS",
              "description": "Discover the future of fashion. Curated for the modern urban explorer with a focus on quality and sustainable design.",
              "url": "https://neonkicks.com",
              "logo": "https://neonkicks.com/logo.png",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "US"
              },
              "offers": {
                "@type": "AggregateOffer",
                "offerCount": products.length || 0,
                "lowPrice": products.length > 0 ? Math.min(...products.map(p => p.price)) : 0,
                "highPrice": products.length > 0 ? Math.max(...products.map(p => p.price)) : 0,
                "priceCurrency": "USD"
              }
            })
          }}
        />
      </Head>
      <div className={styles.container}>
        <Header 
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />
        <FilterBar 
          selectedFilters={selectedFilters}
          onFilterClick={handleFilterClick}
          onClearAll={clearAllFilters}
        />
        <main className={styles.main}>
          <h1 className={styles.mainHeading}>Discover Our Products</h1>
          <p className={styles.resultsCount}>
            Showing {filteredProducts.length} results {searchQuery ? `for "${searchQuery}"` : `for '${selectedFilters.includes('All Products') ? 'All Products' : selectedFilters.join(', ')}'`}
          </p>
          <ProductGrid products={displayedProducts} />
          {hasMore && (
            <button 
              className={styles.loadMoreBtn}
              onClick={loadMoreProducts}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Load More Products'}
            </button>
          )}
        </main>
        <Footer />
      </div>
    </>
  )
}

export async function getServerSideProps() {
  try {
    const apiUrl = process.env.API_URL || 'http://localhost:5000'
    const response = await fetch(`${apiUrl}/api/products`, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }
    
    const products = await response.json()
    
    return {
      props: {
        initialProducts: products
      }
    }
  } catch (error) {
    console.error('Error fetching products:', error)
    // Return empty array if backend is not available
    return {
      props: {
        initialProducts: []
      }
    }
  }
}


