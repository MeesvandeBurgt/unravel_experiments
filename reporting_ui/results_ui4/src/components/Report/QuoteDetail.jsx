import styles from './QuoteDetail.module.css';

const quoteKindLabels = {
  anchor: 'Anchor Quote',
  reinforcing: 'Reinforcing Quote',
  contrasting: 'Contrasting Quote',
};

const quoteKindColors = {
  anchor: { bg: '#dbeafe', text: '#1e40af' },
  reinforcing: { bg: '#d1fae5', text: '#065f46' },
  contrasting: { bg: '#fee2e2', text: '#991b1b' },
};

function QuoteDetail({ quote, quoteKind }) {
  const text = quote.quote_text || quote.utterance_text || '';
  const colors = quoteKindColors[quoteKind] || quoteKindColors.anchor;

  return (
    <div className={styles.quoteDetail}>
      <div className={styles.header}>
        <h2 className={styles.title}>Quote Details</h2>
        <span
          className={styles.quoteKindBadge}
          style={{ background: colors.bg, color: colors.text }}
        >
          {quoteKindLabels[quoteKind] || quoteKind}
        </span>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Quote</h3>
        <p className={styles.quoteText}>{text}</p>
      </section>

      {quote.code_name && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Code</h3>
          <div className={styles.codeInfo}>
            <span className={styles.codeName}>{quote.code_name}</span>
            {quote.code_type && (
              <span className={styles.codeType}>{quote.code_type}</span>
            )}
          </div>
        </section>
      )}

      {quote.reasoning && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Reasoning</h3>
          <p className={styles.text}>{quote.reasoning}</p>
        </section>
      )}

      {quote.utterance_timestamp && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Timestamp</h3>
          <p className={styles.text}>
            {Math.floor(quote.utterance_timestamp / 60)}:
            {String(Math.floor(quote.utterance_timestamp % 60)).padStart(2, '0')}
          </p>
        </section>
      )}
    </div>
  );
}

export default QuoteDetail;

