import React from 'react';
import { motion } from 'framer-motion';
import styles from './PercentageBadge.module.css';

const PercentageBadge = ({ percentage, size = 'large' }) => {
  const getColor = (pct) => {
    if (pct >= 80) return 'var(--accent-primary)';
    if (pct >= 50) return 'rgba(239, 74, 32, 0.8)';
    if (pct >= 30) return 'rgba(239, 74, 32, 0.6)';
    return 'rgba(30, 43, 48, 0.5)';
  };

  return (
    <motion.div
      className={`${styles.badge} ${styles[size]}`}
      style={{ color: getColor(percentage) }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <span className={styles.percentage}>{percentage.toFixed(1)}</span>
      <span className={styles.unit}>%</span>
    </motion.div>
  );
};

export default PercentageBadge;

