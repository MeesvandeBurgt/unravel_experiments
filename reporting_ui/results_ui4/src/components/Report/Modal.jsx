import { FiX } from 'react-icons/fi';
import ClaimDetail from './ClaimDetail';
import QuoteDetail from './QuoteDetail';
import styles from './Modal.module.css';

function Modal({ modalData, onClose }) {
  if (!modalData) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          <FiX className={styles.closeIcon} />
        </button>
        {modalData.type === 'claim' && (
          <ClaimDetail claim={modalData.claim} />
        )}
        {modalData.type === 'quote' && (
          <QuoteDetail quote={modalData.quote} quoteKind={modalData.quoteKind} />
        )}
      </div>
    </div>
  );
}

export default Modal;

