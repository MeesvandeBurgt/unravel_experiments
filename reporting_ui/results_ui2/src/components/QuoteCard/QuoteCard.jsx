import React, { useState } from 'react';
import styles from './QuoteCard.module.css';

function QuoteCard({ quote, conversationId, onNavigateToInterview, showContext = true }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showContextDetails, setShowContextDetails] = useState(false);

  const handlePlayClick = (e) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
    // Fake audio playback - just visual feedback
    setTimeout(() => setIsPlaying(false), 2000);
  };

  const handleQuoteFocus = () => {
    if (showContext) {
      setShowContextDetails(true);
    }
  };

  const handleQuoteBlur = () => {
    setShowContextDetails(false);
  };

  const handleInterviewLink = (e) => {
    e.preventDefault();
    if (onNavigateToInterview && conversationId) {
      onNavigateToInterview(conversationId);
    }
  };

  const quoteText = quote.quote || quote.text || '';
  const contextBefore = quote.context_before || '';
  const contextAfter = quote.context_after || '';
  const startTime = quote.start_time;
  const endTime = quote.end_time;

  return (
    <div 
      className={styles.quoteCard}
      onFocus={handleQuoteFocus}
      onBlur={handleQuoteBlur}
      onMouseEnter={handleQuoteFocus}
      onMouseLeave={handleQuoteBlur}
      tabIndex={0}
    >
      <div className={styles.quoteHeader}>
        <button
          className={`${styles.playButton} ${isPlaying ? styles.playing : ''}`}
          onClick={handlePlayClick}
          aria-label="Play quote audio"
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <rect x="4" y="2" width="2" height="12" />
              <rect x="10" y="2" width="2" height="12" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M3 2l10 6-10 6V2z" />
            </svg>
          )}
        </button>
        {startTime !== undefined && (
          <span className={styles.timestamp}>
            {Math.floor(startTime)}s - {Math.floor(endTime || startTime + 1)}s
          </span>
        )}
        {conversationId && (
          <a
            href={`#interview-${conversationId}`}
            onClick={handleInterviewLink}
            className={styles.interviewLink}
          >
            View Interview →
          </a>
        )}
      </div>

      {showContextDetails && contextBefore && (
        <div className={styles.contextBefore}>
          {contextBefore}
        </div>
      )}

      <div className={styles.quoteText}>
        {quoteText}
      </div>

      {showContextDetails && contextAfter && (
        <div className={styles.contextAfter}>
          {contextAfter}
        </div>
      )}
    </div>
  );
}

export default QuoteCard;