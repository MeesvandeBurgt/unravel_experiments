import React from 'react';
import styles from './Sidebar.module.css';

function Sidebar({ currentView, onNavigate, researchData }) {
  const handleNavClick = (viewType, viewId = null) => {
    onNavigate(viewType, viewId);
  };

  const conversationIds = researchData?.conversationIds || [];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarContent}>
        <h2 className={styles.sidebarTitle}>Navigation</h2>
        
        <nav className={styles.nav}>
          <div className={styles.navSection}>
            <button
              className={`${styles.navItem} ${currentView.type === 'overview' ? styles.active : ''}`}
              onClick={() => handleNavClick('overview')}
            >
              Research Overview
            </button>
          </div>

          <div className={styles.navSection}>
            <h3 className={styles.navSectionTitle}>Interviews</h3>
            {conversationIds.map((convId) => (
              <button
                key={convId}
                className={`${styles.navItem} ${styles.navSubItem} ${
                  currentView.type === 'interview' && currentView.id === convId ? styles.active : ''
                }`}
                onClick={() => handleNavClick('interview', convId)}
              >
                {convId.substring(0, 20)}...
              </button>
            ))}
          </div>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;