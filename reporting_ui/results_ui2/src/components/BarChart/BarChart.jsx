import React, { useState } from 'react';
import styles from './BarChart.module.css';

function BarChart({ clusters, totalParticipants, selectedClusterId, onClusterSelect }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Sort clusters by percentage (descending)
  const sortedClusters = [...clusters].sort((a, b) => b.percentage - a.percentage);

  return (
    <div className={styles.barChart}>
      <div className={styles.chartContainer}>
        {sortedClusters.map((cluster, index) => {
          // Use actual percentage for bar width (percentage is already out of 100)
          const width = cluster.percentage;
          const isHovered = hoveredIndex === index;
          const isActive = selectedClusterId === cluster.cluster_id;

          return (
            <button
              key={cluster.cluster_id}
              className={`${styles.barRow} ${styles.barRowClickable} ${isActive ? styles.barRowActive : ''}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => onClusterSelect && onClusterSelect(cluster.cluster_id)}
            >
              <div className={styles.barLabel}>
                <span className={styles.clusterTheme}>{cluster.theme}</span>
                <span className={styles.clusterRank}>#{cluster.rank}</span>
              </div>
              <div className={styles.barWrapper}>
                <div
                  className={`${styles.bar} ${isHovered ? styles.barHovered : ''} ${isActive ? styles.barActive : ''}`}
                  style={{ width: `${width}%` }}
                >
                  <span className={styles.barValue}>
                    {cluster.participant_count} ({cluster.percentage.toFixed(1)}%)
                  </span>
                </div>
              </div>
              {isHovered && (
                <div className={styles.tooltip}>
                  <div className={styles.tooltipContent}>
                    <strong>{cluster.theme}</strong>
                    <div className={styles.tooltipStats}>
                      <span>{cluster.participant_count} participants</span>
                      <span>{cluster.percentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default BarChart;