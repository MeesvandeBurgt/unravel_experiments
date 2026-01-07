import { useState, useEffect } from 'react';
import { loadThemesData } from '../../utils/themesLoader';
import LeftNavRail from './LeftNavRail';
import ReportBody from './ReportBody';
import ContextPanel from './ContextPanel';
import Modal from './Modal';
import styles from './ResearchReportPage.module.css';

function ResearchReportPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [themeAnchors, setThemeAnchors] = useState({});

  useEffect(() => {
    loadThemesData()
      .then((loadedData) => {
        setData(loadedData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleOpenClaimModal = (claimId, claim, themeId) => {
    setActiveModal({ type: 'claim', claimId, claim, themeId });
  };

  const handleOpenQuoteModal = (quote, quoteKind, claimId) => {
    setActiveModal({ type: 'quote', quote, quoteKind, claimId });
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const registerThemeAnchor = (themeId, element) => {
    if (element) {
      setThemeAnchors((prev) => ({
        ...prev,
        [themeId]: element,
      }));
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <LeftNavRail />
        <div className={styles.loading}>Loading research data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <LeftNavRail />
        <div className={styles.error}>Error loading data: {error}</div>
      </div>
    );
  }

  if (!data || !data.questions) {
    return (
      <div className={styles.container}>
        <LeftNavRail />
        <div className={styles.error}>No data available</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <LeftNavRail />
      <div className={styles.mainContent}>
        <ReportBody
          data={data}
          onRegisterThemeAnchor={registerThemeAnchor}
        />
        <ContextPanel
          data={data}
          themeAnchors={themeAnchors}
          onOpenClaimModal={handleOpenClaimModal}
          onOpenQuoteModal={handleOpenQuoteModal}
        />
      </div>
      {activeModal && (
        <Modal
          modalData={activeModal}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default ResearchReportPage;

