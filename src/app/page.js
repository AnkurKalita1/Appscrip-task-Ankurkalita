"use client";
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { getProducts } from './lib/data-fetcher';
import FilterSidebar from './components/products/FilterSidebar';
import ProductCard from './components/ui/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const fetchedProducts = await getProducts();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const totalItems = products.length;

  return (
    <main className={styles.main}>
      <header className={styles.pageHeader}>
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
      </header>
      
      <div className={`${styles.sidebar} ${isSidebarOpen ? styles.open : ''}`}>
        <button onClick={() => setIsSidebarOpen(false)} className={styles.sidebarCloseButton}>&times;</button>
        <FilterSidebar />
      </div>
      
      <div className={styles.contentWrapper}>
        <div className={styles.desktopSidebar}>
          <FilterSidebar />
        </div>

        <div className={styles.productsArea}>
          <div className={styles.controlsBar}>
            <span className={styles.itemCount}>{totalItems} ITEMS</span>
            <button className={styles.filterToggleButton} onClick={() => setIsSidebarOpen(true)}>
              FILTER
            </button>
            <span className={styles.hideFilter}>HIDE FILTER</span>
            <div className={styles.sortDropdown}>
              <select>
                <option>RECOMMENDED</option>
                <option>NEWEST</option>
                <option>PRICE: HIGH TO LOW</option>
                <option>PRICE: LOW TO HIGH</option>
              </select>
            </div>
          </div>
          
          {loading ? (
            <p>Loading products...</p>
          ) : (
            <div className={styles.productGrid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

