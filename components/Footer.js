import styles from '../styles/Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h2 className={styles.footerLogo}>NEONKICKS</h2>
          <p className={styles.footerDescription}>
            Discover the future of fashion. Curated for the modern urban explorer with a focus on quality and sustainable design.
          </p>
          <div className={styles.contactIcons}>
            <span className={styles.contactIcon} aria-label="Phone">📞</span>
            <span className={styles.contactIcon} aria-label="Email">✉️</span>
            <span className={styles.contactIcon} aria-label="Shopping bag">🛍️</span>
          </div>
        </div>
        
        <div className={styles.footerSection}>
          <h3 className={styles.footerHeading}>Shop</h3>
          <ul className={styles.footerLinks}>
            <li><a href="#new-arrivals">New Arrivals</a></li>
            <li><a href="#best-sellers">Best Sellers</a></li>
            <li><a href="#mens">Men's Collection</a></li>
            <li><a href="#womens">Women's Collection</a></li>
            <li><a href="#accessories">Accessories</a></li>
          </ul>
        </div>
        
        <div className={styles.footerSection}>
          <h3 className={styles.footerHeading}>Help & Support</h3>
          <ul className={styles.footerLinks}>
            <li><a href="#order-status">Order Status</a></li>
            <li><a href="#shipping">Shipping & Returns</a></li>
            <li><a href="#size-guide">Size Guide</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
        
        <div className={styles.footerSection}>
          <h3 className={styles.footerHeading}>Stay in the Loop</h3>
          <p className={styles.newsletterText}>
            Subscribe for exclusive drops and 10% off your first order.
          </p>
          <form className={styles.newsletterForm}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className={styles.emailInput}
              aria-label="Email address"
            />
            <button type="submit" className={styles.subscribeBtn}>
              Subscribe
            </button>
          </form>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Twitter">🐦</a>
          </div>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <p className={styles.copyright}>© 2023 Neonkicks Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}

