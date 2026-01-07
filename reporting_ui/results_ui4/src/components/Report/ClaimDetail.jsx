import styles from './ClaimDetail.module.css';

function ClaimDetail({ claim }) {
  return (
    <div className={styles.claimDetail}>
      <div className={styles.header}>
        <h2 className={styles.title}>Claim Details</h2>
        <span className={styles.participantsBadge}>
          {claim.grounded_in_participants} participants
        </span>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Claim</h3>
        <p className={styles.text}>{claim.claim}</p>
      </section>

      {claim.boundary && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Boundary</h3>
          <p className={styles.text}>{claim.boundary}</p>
        </section>
      )}

      {claim.reasoning && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Reasoning</h3>
          <p className={styles.text}>{claim.reasoning}</p>
        </section>
      )}

      {claim.supporting_patterns && claim.supporting_patterns.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Supporting Patterns</h3>
          <ul className={styles.patternList}>
            {claim.supporting_patterns.map((pattern, idx) => (
              <li key={idx} className={styles.patternItem}>{pattern}</li>
            ))}
          </ul>
        </section>
      )}

      {claim.evidence && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Associated Codes</h3>
          <div className={styles.codesList}>
            {claim.evidence.anchor_quote && (
              <div className={styles.codeItem}>
                <span className={styles.codeName}>{claim.evidence.anchor_quote.code_name}</span>
                <span className={styles.codeType}>{claim.evidence.anchor_quote.code_type}</span>
              </div>
            )}
            {claim.evidence.reinforcing_quote && (
              <div className={styles.codeItem}>
                <span className={styles.codeName}>{claim.evidence.reinforcing_quote.code_name}</span>
                <span className={styles.codeType}>{claim.evidence.reinforcing_quote.code_type}</span>
              </div>
            )}
            {claim.evidence.contrasting_quote && (
              <div className={styles.codeItem}>
                <span className={styles.codeName}>{claim.evidence.contrasting_quote.code_name}</span>
                <span className={styles.codeType}>{claim.evidence.contrasting_quote.code_type}</span>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default ClaimDetail;

