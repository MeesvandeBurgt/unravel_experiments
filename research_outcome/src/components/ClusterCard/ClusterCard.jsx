import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PercentageBadge from '../Charts/PercentageBadge';
import BarChart from '../Charts/BarChart';
import Quote from '../Quote/Quote';
import styles from './ClusterCard.module.css';

const ClusterCard = ({ cluster, questionId }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showQuotes, setShowQuotes] = useState(false);

  const keyQuotes = cluster.key_quotes || [];
  const hasQuotes = keyQuotes.length > 0;

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <h3 className={styles.theme}>{cluster.theme}</h3>
          <span className={styles.rank}>#{cluster.rank}</span>
        </div>
        <PercentageBadge percentage={cluster.percentage} size="medium" />
      </div>

      <div className={styles.stats}>
        <span className={styles.stat}>
          <strong>{cluster.participant_count}</strong> participants
        </span>
        <span className={styles.stat}>
          <strong>{cluster.percentage.toFixed(1)}%</strong> of total
        </span>
      </div>

      <div className={styles.description}>
        <p>{cluster.description}</p>
      </div>

      {cluster.significance && (
        <div className={styles.significance}>
          <span className={styles.significanceLabel}>Significance</span>
          <p>{cluster.significance}</p>
        </div>
      )}

      {hasQuotes && (
        <div className={styles.quotesSection}>
          <button
            className={styles.toggleQuotes}
            onClick={() => setShowQuotes(!showQuotes)}
            aria-label={showQuotes ? 'Hide quotes' : 'Show quotes'}
          >
            {showQuotes ? 'Hide' : 'View'} Key Quotes ({keyQuotes.length})
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={showQuotes ? styles.rotated : ''}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <AnimatePresence>
            {showQuotes && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={styles.quotesList}
              >
                {keyQuotes.map((quoteData, index) => (
                  <Quote
                    key={index}
                    quote={quoteData.quote}
                    contextBefore={quoteData.context_before}
                    contextAfter={quoteData.context_after}
                    conversationId={quoteData.conversation_id}
                    startTime={quoteData.start_time || null}
                    endTime={quoteData.end_time || null}
                    isInterviewee={true}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className={styles.chartContainer}>
        <BarChart
          data={[cluster]}
          height={60}
        />
      </div>
    </motion.div>
  );
};

export default ClusterCard;

