import React from 'react';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoText}>Research Insights</span>
      </div>
      <nav className={styles.nav}>
        <span className={styles.projectName}>Synergy Week Student Research</span>
      </nav>
    </header>
  );
};

export default Header;

