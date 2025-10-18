import Image from 'next/image';
import styles from '../../page.module.css'; // Use the main page styles

export default function ProductCard({ product }) {
  return (
    <div className={styles.productCard}>
      <div className={styles.productImageContainer}>
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          className={styles.productImage}
        />
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <div className={styles.productActions}>
          <span className={styles.productPriceInfo}>Sign in or Create an account to see pricing</span>
          <button>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.0007 20.9992C11.6067 20.9992 11.2319 20.8441 10.9567 20.5658L4.29841 13.8427C2.42841 11.9569 2.42841 8.95691 4.29841 7.07109C6.16841 5.18527 9.13841 5.18527 10.9984 7.07109L12.0007 8.0822L13.0029 7.07109C14.8729 5.18527 17.8429 5.18527 19.7029 7.07109C21.5729 8.95691 21.5729 11.9569 19.7029 13.8427L13.0446 20.5658C12.7694 20.8441 12.3946 20.9992 12.0007 20.9992Z" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

