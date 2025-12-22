import React from 'react';
import BarChart from '../BarChart/BarChart';
import ClusterCard from '../ClusterCard/ClusterCard';
import styles from './QuestionView.module.css';

function QuestionView({ questionId, researchData, onNavigateToInterview }) {
  const questionConfig = researchData?.researchConfig?.questions?.find(q => q.id === questionId);
  const questionData = researchData?.questions?.[questionId];

  if (!questionData || !questionConfig) {
    return (
      <div className={styles.questionView}>
        <p>Question not found.</p>
      </div>
    );
  }

  const clusters = questionData.clusters || [];
  const totalParticipants = clusters[0]?.participant_count || 0;

  return (
    <div className={styles.questionView}>
      <header className={styles.header}>
        <div className={styles.questionHeader}>
          <span className={styles.questionId}>{questionId.toUpperCase()}</span>
          <h1 className={styles.questionText}>{questionConfig.text}</h1>
        </div>
        {questionConfig.description && (
          <p className={styles.questionDescription}>{questionConfig.description}</p>
        )}
      </header>

      {questionData.executive_summary && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Executive Summary</h2>
          <div className={styles.executiveSummary}>
            {questionData.executive_summary.split('\n\n').map((paragraph, index) => (
              <p key={index} className={styles.summaryParagraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}

      {clusters.length > 0 && (
        <section className={styles.section}>
          <BarChart 
            clusters={clusters} 
            totalParticipants={totalParticipants}
          />
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Answer Clusters</h2>
        <div className={styles.clustersList}>
          {clusters.map((cluster) => (
            <ClusterCard
              key={cluster.cluster_id}
              cluster={cluster}
              onNavigateToInterview={onNavigateToInterview}
            />
          ))}
        </div>
      </section>

      {questionData.gems && questionData.gems.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Insights</h2>
          <div className={styles.gemsList}>
            {questionData.gems.map((gem, index) => (
              <div key={index} className={styles.gemCard}>
                <h3 className={styles.gemInsight}>{gem.insight}</h3>
                {gem.source_quote && (
                  <div className={styles.gemQuote}>
                    <em>"{gem.source_quote.substring(0, 200)}..."</em>
                  </div>
                )}
                <div className={styles.gemSignificance}>
                  <strong>Why it matters:</strong> {gem.why_it_matters}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default QuestionView;