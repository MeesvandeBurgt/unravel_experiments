import React from 'react';
import { useResearch } from '../../context/ResearchContext';
import styles from './Sidebar.module.css';

const Sidebar = ({ activeQuestion, onQuestionSelect, onDashboardSelect }) => {
  const { config, loading, getTotalParticipants, getTotalQuotes } = useResearch();

  if (loading || !config) {
    return <div className={styles.sidebar}>Loading...</div>;
  }

  const totalParticipants = getTotalParticipants();
  const totalQuotes = getTotalQuotes();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.overviewCard}>
        <h2 className={styles.projectName}>{config.research_context.project_name}</h2>
        <p className={styles.briefing}>{config.research_context.briefing.slice(0, 150)}...</p>
      </div>

      <div className={styles.statsCard}>
        <h3 className={styles.statsTitle}>Quick Stats</h3>
        <div className={styles.statsGrid}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{totalParticipants}</span>
            <span className={styles.statLabel}>Participants</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{config.questions.length}</span>
            <span className={styles.statLabel}>Questions</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{totalQuotes}</span>
            <span className={styles.statLabel}>Quotes</span>
          </div>
        </div>
      </div>

      <nav className={styles.nav}>
        <button
          className={`${styles.navItem} ${!activeQuestion ? styles.active : ''}`}
          onClick={onDashboardSelect}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          Dashboard
        </button>

        <div className={styles.questionsSection}>
          <h3 className={styles.sectionTitle}>Research Questions</h3>
          {config.questions.map((question) => (
            <button
              key={question.id}
              className={`${styles.navItem} ${activeQuestion === question.id ? styles.active : ''}`}
              onClick={() => onQuestionSelect(question.id)}
            >
              <span className={styles.questionNumber}>{question.id.toUpperCase()}</span>
              <span className={styles.questionText}>{question.text.slice(0, 60)}...</span>
            </button>
          ))}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;

