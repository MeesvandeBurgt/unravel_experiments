import ClaimCard from './ClaimCard';
import QuoteCard from './QuoteCard';
import styles from './ClaimGroup.module.css';

function ClaimGroup({ claim, themeId, onOpenClaimModal, onOpenQuoteModal }) {
  const handleClaimClick = () => {
    onOpenClaimModal(claim.claim_id, claim, themeId);
  };

  const handleQuoteClick = (quote, quoteKind) => {
    onOpenQuoteModal(quote, quoteKind, claim.claim_id);
  };

  return (
    <div className={styles.claimGroup}>
      <ClaimCard
        claim={claim}
        onClick={handleClaimClick}
      />
      {claim.evidence && (
        <div className={styles.quotesArc}>
          {claim.evidence.anchor_quote && (
            <QuoteCard
              quote={claim.evidence.anchor_quote}
              quoteKind="anchor"
              onClick={() => handleQuoteClick(claim.evidence.anchor_quote, 'anchor')}
            />
          )}
          {claim.evidence.reinforcing_quote && (
            <QuoteCard
              quote={claim.evidence.reinforcing_quote}
              quoteKind="reinforcing"
              onClick={() => handleQuoteClick(claim.evidence.reinforcing_quote, 'reinforcing')}
            />
          )}
          {claim.evidence.contrasting_quote && (
            <QuoteCard
              quote={claim.evidence.contrasting_quote}
              quoteKind="contrasting"
              onClick={() => handleQuoteClick(claim.evidence.contrasting_quote, 'contrasting')}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default ClaimGroup;

