import React from 'react';
import { motion } from 'framer-motion';
import { useResearch } from '../../context/ResearchContext';
import BarChart from '../Charts/BarChart';
import PercentageBadge from '../Charts/PercentageBadge';
import styles from './Dashboard.module.css';

const Dashboard = ({ onQuestionSelect }) => {
  const { config, getSynthesisByQuestion, loading } = useResearch();

  if (loading || !config) {
    return <div className={styles.container}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Research Insights Dashboard</h1>
        <p className={styles.subtitle}>
          Overview of all research questions and key findings
        </p>
      </div>

      <div className={styles.questionsGrid}>
        {config.questions.map((question, index) => {
          const synthesis = getSynthesisByQuestion(question.id);
          const topClusters = synthesis?.clusters
            ?.sort((a, b) => b.percentage - a.percentage)
            .slice(0, 3) || [];

          return (
            <motion.div
              key={question.id}
              className={styles.questionCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onQuestionSelect(question.id)}
            >
              <div className={styles.cardHeader}>
                <span className={styles.questionId}>{question.id.toUpperCase()}</span>
                <h2 className={styles.questionTitle}>{question.text}</h2>
              </div>

              {topClusters.length > 0 && (
                <div className={styles.topClusters}>
                  <h3 className={styles.clustersTitle}>Top Insights</h3>
                  <div className={styles.clustersList}>
                    {topClusters.map((cluster, idx) => (
                      <div key={cluster.cluster_id} className={styles.clusterItem}>
                        <span className={styles.clusterTheme}>{cluster.theme}</span>
                        <PercentageBadge percentage={cluster.percentage} size="small" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {topClusters.length > 0 && (
                <div className={styles.miniChart}>
                  <BarChart data={topClusters} height={80} />
                </div>
              )}

              <button className={styles.exploreButton}>
                Explore Question
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;

