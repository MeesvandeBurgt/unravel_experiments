import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import styles from './DonutChart.module.css';

const DonutChart = ({ data, height = 250 }) => {
  // Sort by percentage and take top 5, group rest as "Other"
  const sortedData = [...data].sort((a, b) => b.percentage - a.percentage);
  const topData = sortedData.slice(0, 5);
  const otherPercentage = sortedData.slice(5).reduce((sum, item) => sum + item.percentage, 0);
  
  const chartData = [...topData];
  if (otherPercentage > 0) {
    chartData.push({ theme: 'Other', percentage: otherPercentage, cluster_id: 'other' });
  }

  const colors = [
    'var(--accent-primary)',
    'rgba(239, 74, 32, 0.8)',
    'rgba(239, 74, 32, 0.6)',
    'rgba(239, 74, 32, 0.4)',
    'rgba(30, 43, 48, 0.3)',
    'rgba(30, 43, 48, 0.2)',
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className={styles.tooltip}>
          <p className={styles.tooltipLabel}>{payload[0].name}</p>
          <p className={styles.tooltipValue}>{payload[0].value.toFixed(1)}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={styles.container}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="percentage"
            label={({ percentage }) => `${percentage.toFixed(0)}%`}
            labelLine={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonutChart;

