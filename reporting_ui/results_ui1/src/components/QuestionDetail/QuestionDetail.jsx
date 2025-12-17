import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResearch } from '../../context/ResearchContext';
import ClusterCard from '../ClusterCard/ClusterCard';
import DonutChart from '../Charts/DonutChart';
import styles from './QuestionDetail.module.css';

const QuestionDetail = ({ questionId }) => {
  const { getQuestionById, getSynthesisByQuestion } = useResearch();
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);

  const question = getQuestionById(questionId);
  const synthesis = getSynthesisByQuestion(questionId);

  if (!question || !synthesis) {
    return <div className={styles.container}>Question not found</div>;
  }

  const clusters = synthesis.clusters || [];
  const gems = synthesis.gems || [];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.questionHeader}>
          <span className={styles.questionId}>{questionId.toUpperCase()}</span>
          <h1 className={styles.questionText}>{question.text}</h1>
          <p className={styles.questionDescription}>{question.description}</p>
        </div>
      </div>

      <div className={styles.summarySection}>
        <button
          className={styles.summaryToggle}
          onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
        >
          <span>Executive Summary</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={isSummaryExpanded ? styles.rotated : ''}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <AnimatePresence>
          {isSummaryExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={styles.summaryContent}
            >
              <p className={styles.summaryText}>{synthesis.executive_summary}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.overviewSection}>
        <h2 className={styles.sectionTitle}>Cluster Overview</h2>
        <div className={styles.chartWrapper}>
          <DonutChart data={clusters} height={300} />
        </div>
      </div>

      <div className={styles.clustersSection}>
        <h2 className={styles.sectionTitle}>Detailed Clusters</h2>
        <div className={styles.clustersGrid}>
          {clusters.map((cluster) => (
            <ClusterCard
              key={cluster.cluster_id}
              cluster={cluster}
              questionId={questionId}
            />
          ))}
        </div>
      </div>

      {gems.length > 0 && (
        <div className={styles.gemsSection}>
          <h2 className={styles.sectionTitle}>Key Insights</h2>
          <div className={styles.gemsGrid}>
            {gems.map((gem, index) => (
              <motion.div
                key={index}
                className={styles.gemCard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={styles.gemIcon}>💎</div>
                <h3 className={styles.gemInsight}>{gem.insight}</h3>
                <p className={styles.gemQuote}>"{gem.source_quote.slice(0, 150)}..."</p>
                <div className={styles.gemWhy}>
                  <span className={styles.gemWhyLabel}>Why it matters:</span>
                  <p>{gem.why_it_matters}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionDetail;

