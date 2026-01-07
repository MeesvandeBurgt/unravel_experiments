import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import styles from './TaxonomyBlock.module.css';

function TaxonomyBlock() {
  const [expandedItems, setExpandedItems] = useState(new Set());

  // Stub data - will be replaced with actual data from quantified_codes.json later
  const taxonomyData = [
    { label: 'Seeking structured workshops', frequency: 12 },
    { label: 'Desiring hands-on coaching', frequency: 9 },
    { label: 'Preferring small-group formats', frequency: 8 },
    { label: 'Wanting step-by-step guidance', frequency: 7 },
  ];

  const toggleItem = (index) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className={styles.taxonomyBlock}>
      <h4 className={styles.taxonomyTitle}>Most Common Motivations</h4>
      <ul className={styles.taxonomyList}>
        {taxonomyData.map((item, index) => (
          <li key={index} className={styles.taxonomyItem}>
            <button
              className={styles.taxonomyHeader}
              onClick={() => toggleItem(index)}
            >
              <span className={styles.taxonomyLabel}>{item.label}</span>
              <div className={styles.taxonomyMeta}>
                <span className={styles.frequency}>{item.frequency}</span>
                {expandedItems.has(index) ? (
                  <FiChevronUp className={styles.expandIcon} />
                ) : (
                  <FiChevronDown className={styles.expandIcon} />
                )}
              </div>
            </button>
            {expandedItems.has(index) && (
              <div className={styles.taxonomyContent}>
                <p className={styles.placeholderText}>
                  Quotes for this taxonomy item will appear here when connected to quantified_codes.json
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaxonomyBlock;

