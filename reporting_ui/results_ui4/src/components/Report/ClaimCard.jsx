import { FiChevronRight } from 'react-icons/fi';
import styles from './ClaimCard.module.css';

const MAX_PREVIEW_LENGTH = 200;

function ClaimCard({ claim, onClick }) {
  const isTruncated = claim.claim.length > MAX_PREVIEW_LENGTH;
  const previewText = isTruncated
    ? claim.claim.substring(0, MAX_PREVIEW_LENGTH) + '...'
    : claim.claim;

  return (
    <div className={styles.claimCard} onClick={onClick}>
      <div className={styles.claimHeader}>
        <span className={styles.claimLabel}>Pattern-backed claim</span>
        <span className={styles.participantsChip}>
          {claim.grounded_in_participants} participants
        </span>
      </div>
      <p className={styles.claimText}>{previewText}</p>
      {isTruncated && (
        <button className={styles.moreButton}>
          More <FiChevronRight className={styles.moreIcon} />
        </button>
      )}
    </div>
  );
}

export default ClaimCard;

