import React from 'react';
import QuoteCard from '../QuoteCard/QuoteCard';
import styles from './ClusterCard.module.css';

function ClusterCard({ cluster, onNavigateToInterview }) {
  const quotes = cluster.mergedQuotes || cluster.key_quotes || [];

  return (
    <div className={styles.clusterCard}>
      <div className={styles.clusterHeader}>
        <div className={styles.clusterTitleRow}>
          <h3 className={styles.clusterTheme}>{cluster.theme}</h3>
          <div className={styles.clusterStats}>
            <span className={styles.participantCount}>
              {cluster.participant_count} participants
            </span>
            <span className={styles.percentage}>
              {cluster.percentage.toFixed(1)}%
            </span>
            <span className={styles.rank}>Rank #{cluster.rank}</span>
          </div>
        </div>
      </div>

      <div className={styles.clusterContent}>
        <div className={styles.clusterDescription}>
          <h4 className={styles.sectionTitle}>Description</h4>
          <p>{cluster.description}</p>
        </div>

        {cluster.significance && (
          <div className={styles.clusterSignificance}>
            <h4 className={styles.sectionTitle}>Significance</h4>
            <p>{cluster.significance}</p>
          </div>
        )}

        {quotes.length > 0 && (
          <div className={styles.clusterQuotes}>
            <h4 className={styles.sectionTitle}>
              Key Quotes ({quotes.length})
            </h4>
            <div className={styles.quotesList}>
              {quotes.map((quote, index) => (
                <QuoteCard
                  key={index}
                  quote={quote}
                  conversationId={quote.conversation_id}
                  onNavigateToInterview={onNavigateToInterview}
                  showContext={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClusterCard;