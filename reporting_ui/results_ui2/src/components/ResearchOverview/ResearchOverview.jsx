import React, { useState } from 'react';
import BarChart from '../BarChart/BarChart';
import QuoteCard from '../QuoteCard/QuoteCard';
import styles from './ResearchOverview.module.css';

function ResearchOverview({
  researchData,
  selectedQuestionId,
  selectedClusterId,
  rightColumnWidth,
  viewMode,
  onQuestionSelect,
  onClusterSelect,
  onInsightsClick,
  onToggleColumnWidth,
  onBackToOverview,
  onNavigateToInterview
}) {
  const [objectivesExpanded, setObjectivesExpanded] = useState(false);
  const [execSummaryExpanded, setExecSummaryExpanded] = useState(false);
  
  const researchContext = researchData?.finalReport?.research_context || researchData?.researchConfig?.research_context;
  const metadata = researchData?.metadata || {};
  const pipelineMetadata = researchData?.pipelineMetadata || {};
  const questions = researchData?.researchConfig?.questions || [];
  
  // Get current question data
  const currentQuestion = questions.find(q => q.id === selectedQuestionId);
  const questionData = selectedQuestionId ? researchData?.questions?.[selectedQuestionId] : null;
  const clusters = questionData?.clusters || [];
  // Use total participants from overview page (total interviews)
  const totalParticipants = pipelineMetadata.num_transcripts || 0;
  
  // Get selected cluster data
  const selectedCluster = selectedClusterId && questionData
    ? clusters.find(c => c.cluster_id === selectedClusterId)
    : null;
  
  // Get question index for navigation
  const currentQuestionIndex = selectedQuestionId
    ? questions.findIndex(q => q.id === selectedQuestionId)
    : -1;
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      onQuestionSelect(questions[currentQuestionIndex + 1].id);
    }
  };
  
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      onQuestionSelect(questions[currentQuestionIndex - 1].id);
    }
  };

  // Render left column content based on view mode
  const renderLeftColumn = () => {
    if (viewMode === 'cluster' && selectedCluster) {
      // Cluster detail view
      const quotes = selectedCluster.mergedQuotes || selectedCluster.key_quotes || [];
      
      return (
        <div className={styles.clusterDetailView}>
          <button className={styles.backButton} onClick={onBackToOverview}>
            ← Back to Overview
          </button>
          <header className={styles.clusterHeader}>
            <h1 className={styles.clusterTitle}>{selectedCluster.theme}</h1>
            <div className={styles.clusterStats}>
              <span className={styles.statItem}>
                {selectedCluster.participant_count} participants
              </span>
              <span className={styles.statItem}>
                {selectedCluster.percentage.toFixed(1)}%
              </span>
              <span className={styles.statItem}>
                Rank #{selectedCluster.rank}
              </span>
            </div>
          </header>
          
          <div className={styles.clusterDetailsGrid}>
            <div className={styles.clusterDescription}>
              <h2 className={styles.detailSectionTitle}>Description</h2>
              <p>{selectedCluster.description}</p>
            </div>
            {selectedCluster.significance && (
              <div className={styles.clusterSignificance}>
                <h2 className={styles.detailSectionTitle}>Significance</h2>
                <p>{selectedCluster.significance}</p>
              </div>
            )}
          </div>
          
          <div className={styles.quotesSection}>
            <h2 className={styles.detailSectionTitle}>Key Quotes</h2>
            <div className={styles.quotesScrollable}>
              {quotes.map((quote, index) => (
                <QuoteCard
                  key={index}
                  quote={quote}
                  conversationId={quote.conversation_id}
                  onNavigateToInterview={onNavigateToInterview}
                  showContext={true}
                />
              ))}
            </div>
          </div>
        </div>
      );
    }
    
    if (viewMode === 'insights' && questionData?.gems) {
      // Insights view
      return (
        <div className={styles.insightsView}>
          <button className={styles.backButton} onClick={onBackToOverview}>
            ← Back to Overview
          </button>
          <header className={styles.insightsHeader}>
            <h1 className={styles.insightsTitle}>Key Insights</h1>
            <span className={styles.questionIdBadge}>{selectedQuestionId?.toUpperCase()}</span>
          </header>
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
        </div>
      );
    }
    
    // Default overview view
    return (
      <div className={styles.leftColumn}>
        <header className={styles.header}>
          <h1 className={styles.title}>{researchContext?.project_name || 'Research Overview'}</h1>
          <div className={styles.metadata}>
            <span>{metadata.num_questions || questions.length} Research Questions</span>
            <span>•</span>
            <span>{pipelineMetadata.num_transcripts || 0} Interviews</span>
            <span>•</span>
            <span>{metadata.total_gems || 0} Key Insights</span>
          </div>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Research Briefing</h2>
          <p className={styles.briefing}>{researchContext?.briefing}</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Research Questions</h2>
          <div className={styles.questionsList}>
            {questions.map((question) => {
              const qData = researchData?.questions?.[question.id];
              const participantCount = qData?.clusters?.[0]?.participant_count || 0;
              const isActive = selectedQuestionId === question.id;
              
              return (
                <button
                  key={question.id}
                  className={`${styles.questionButton} ${isActive ? styles.questionButtonActive : ''}`}
                  onClick={() => onQuestionSelect(question.id)}
                >
                  <div className={styles.questionButtonHeader}>
                    <span className={styles.questionId}>{question.id.toUpperCase()}</span>
                    <span className={styles.questionParticipantCount}>
                      {participantCount} participants
                    </span>
                  </div>
                  <h3 className={styles.questionText}>{question.text}</h3>
                  {question.description && (
                    <p className={styles.questionDescription}>{question.description}</p>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  };

  // Render right column content
  const renderRightColumn = () => {
    if (!selectedQuestionId || !questionData) {
      return (
        <div className={`${styles.rightColumn} ${styles[rightColumnWidth]}`}>
          <div className={styles.emptyState}>
            <p>Select a research question to view details</p>
          </div>
        </div>
      );
    }

    const isNarrow = rightColumnWidth === 'narrow';
    
    return (
      <div className={`${styles.rightColumn} ${styles[rightColumnWidth]}`}>
        <div className={styles.rightColumnHeader}>
          <div className={styles.questionNavigation}>
            <div className={styles.questionNavigationControls}>
              <button
                className={styles.navButton}
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex <= 0}
              >
                ←
              </button>
              <span className={styles.questionCounter}>
                {currentQuestionIndex + 1} / {questions.length}
              </span>
              <button
                className={styles.navButton}
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex >= questions.length - 1}
              >
                →
              </button>
            </div>
            <button
              className={styles.toggleWidthButton}
              onClick={onToggleColumnWidth}
              title={isNarrow ? 'Expand column' : 'Collapse column'}
            >
              {isNarrow ? '⤢' : '⤡'}
            </button>
          </div>
        </div>

        <div className={styles.rightColumnContent}>
          {!isNarrow && (
            <>
              <header className={styles.questionHeader}>
                <span className={styles.questionId}>{selectedQuestionId.toUpperCase()}</span>
                <h1 className={styles.questionText}>{currentQuestion?.text || ''}</h1>
              </header>

              {questionData.executive_summary && (
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>Executive Summary</h2>
                  <div className={styles.executiveSummary}>
                    <div className={`${styles.summaryContent} ${execSummaryExpanded ? styles.summaryExpanded : styles.summaryCollapsed}`}>
                      {questionData.executive_summary.split('\n\n').map((paragraph, index) => (
                        <p key={index} className={styles.summaryParagraph}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <button
                      className={styles.readMoreButton}
                      onClick={() => setExecSummaryExpanded(!execSummaryExpanded)}
                    >
                      {execSummaryExpanded ? 'Read less' : 'Read more'}
                    </button>
                  </div>
                </section>
              )}
            </>
          )}

          {isNarrow && (
            <div className={styles.narrowQuestionHeader}>
              <span className={styles.questionId}>{selectedQuestionId.toUpperCase()}</span>
              <h2 className={styles.narrowQuestionText}>
                {currentQuestion?.text.length > 60
                  ? `${currentQuestion.text.substring(0, 60)}...`
                  : currentQuestion?.text}
              </h2>
            </div>
          )}

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Answer Frequency</h2>
            {isNarrow ? (
              <div className={styles.clustersCompact}>
                {(() => {
                  // Calculate max width of first words to align bars
                  const firstWords = clusters.map(c => c.theme.split(' ')[0]);
                  const maxLabelWidth = Math.max(...firstWords.map(word => {
                    // Approximate width: ~8px per character for font-size 14px
                    return word.length * 8;
                  })) + 8; // Minimal padding
                  
                  return clusters.map((cluster) => {
                    const isActive = selectedClusterId === cluster.cluster_id;
                    const firstWord = cluster.theme.split(' ')[0];
                    // Use actual percentage for bar width (percentage is already out of 100)
                    const barWidth = cluster.percentage;
                    
                    return (
                      <button
                        key={cluster.cluster_id}
                        className={`${styles.clusterCompact} ${isActive ? styles.clusterCompactActive : ''}`}
                        onClick={() => onClusterSelect(cluster.cluster_id)}
                      >
                        <span 
                          className={styles.clusterCompactLabel}
                          style={{ width: `${maxLabelWidth}px` }}
                        >
                          {firstWord}
                        </span>
                        <div className={styles.clusterCompactBarWrapper}>
                          <div className={styles.clusterCompactBar}>
                            <div
                              className={styles.clusterCompactBarFill}
                              style={{ width: `${barWidth}%` }}
                            >
                              <span className={styles.clusterCompactValue}>
                                {cluster.participant_count}
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  });
                })()}
              </div>
            ) : (
              <BarChart 
                clusters={clusters} 
                totalParticipants={totalParticipants}
                selectedClusterId={selectedClusterId}
                onClusterSelect={onClusterSelect}
              />
            )}
          </section>

          <div className={styles.insightsHeaderSection}>
            <button 
              className={`${styles.insightsButton} ${viewMode === 'insights' ? styles.insightsButtonActive : ''}`} 
              onClick={onInsightsClick}
            >
              Insights
            </button>
          </div>
        </div>
      </div>
    );
  };

  const leftColumnClass = rightColumnWidth === 'narrow' 
    ? `${styles.leftColumn} ${styles.withNarrowRight}`
    : `${styles.leftColumn} ${styles.withWideRight}`;

  return (
    <div className={styles.twoColumnLayout}>
      <div className={leftColumnClass}>
        {renderLeftColumn()}
      </div>
      {renderRightColumn()}
    </div>
  );
}

export default ResearchOverview;
