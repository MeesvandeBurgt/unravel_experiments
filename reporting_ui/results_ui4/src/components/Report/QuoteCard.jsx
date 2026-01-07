import styles from './QuoteCard.module.css';

const MAX_PREVIEW_LENGTH = 120;

const quoteKindLabels = {
  anchor: 'Anchor quote',
  reinforcing: 'Reinforcing',
  contrasting: 'Contrasting',
};

const quoteKindColors = {
  anchor: { bg: '#dbeafe', text: '#1e40af' },
  reinforcing: { bg: '#d1fae5', text: '#065f46' },
  contrasting: { bg: '#fee2e2', text: '#991b1b' },
};

function QuoteCard({ quote, quoteKind, onClick }) {
  const text = quote.quote_text || quote.utterance_text || '';
  const isTruncated = text.length > MAX_PREVIEW_LENGTH;
  const previewText = isTruncated
    ? text.substring(0, MAX_PREVIEW_LENGTH) + '...'
    : text;

  const colors = quoteKindColors[quoteKind] || quoteKindColors.anchor;

  return (
    <div className={styles.quoteCard} onClick={onClick}>
      <div className={styles.quoteHeader}>
        <span
          className={styles.quoteKindLabel}
          style={{ background: colors.bg, color: colors.text }}
        >
          {quoteKindLabels[quoteKind] || quoteKind}
        </span>
      </div>
      <p className={styles.quoteText}>{previewText}</p>
      {isTruncated && (
        <div className={styles.fadeOverlay} />
      )}
      {quote.code_name && (
        <div className={styles.codeTag}>
          <span className={styles.codeName}>{quote.code_name}</span>
          {quote.code_type && (
            <span className={styles.codeType}>{quote.code_type}</span>
          )}
        </div>
      )}
    </div>
  );
}

export default QuoteCard;

