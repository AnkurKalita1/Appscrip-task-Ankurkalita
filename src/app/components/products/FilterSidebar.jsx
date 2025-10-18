"use client";
import { useState } from 'react';
import styles from '../../page.module.css'; // Assuming styles are in page.module.css

// A reusable component for each filter section
const FilterSection = ({ title, options, isCustomizable = false }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.filterSection}>
      <button onClick={() => setIsOpen(!isOpen)} className={styles.filterHeader}>
        <span>{title}</span>
        <span className={`${styles.filterArrow} ${isOpen ? styles.open : ''}`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      </button>
      {isOpen && (
        <ul className={styles.filterOptions}>
          {isCustomizable ? (
            <li className={styles.customizableLink}>All</li>
          ) : (
            options.map(option => <li key={option}>{option}</li>)
          )}
        </ul>
      )}
    </div>
  );
};


export default function FilterSidebar() {
  // Define the filter sections data
  const filters = [
    { title: 'IDEAL FOR', options: ['All'] },
    { title: 'OCCASION', options: ['All'] },
    { title: 'WORK', options: ['All'] },
    { title: 'FABRIC', options: ['All'] },
    { title: 'SEGMENT', options: ['All'] },
    { title: 'SUITABLE FOR', options: ['All'] },
    { title: 'RAW MATERIALS', options: ['All'] },
    { title: 'PATTERN', options: ['All'] },
  ];

  return (
    <div className={styles.sidebarContent}>
      <div className={styles.customizableSection}>
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>
      {filters.map(filter => (
        <FilterSection
          key={filter.title}
          title={filter.title}
          options={filter.options}
        />
      ))}
    </div>
  );
}

