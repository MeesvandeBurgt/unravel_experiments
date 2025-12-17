import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Quote.module.css';

const Quote = ({ quote, contextBefore, contextAfter, conversationId, startTime, endTime, isInterviewee = true }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.onended = () => setIsPlaying(false);
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } else {
        // Mockup audio - just animate the waveform
        audioRef.current.play().catch(() => {
          // If no audio file, just simulate playback
          const duration = (endTime && startTime) ? (endTime - startTime) * 1000 : 3000;
          setTimeout(() => setIsPlaying(false), duration);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const duration = (endTime && startTime) ? Math.round(endTime - startTime) : null;

  return (
    <div className={`${styles.quoteContainer} ${isInterviewee ? styles.interviewee : styles.unravel}`}>
      <div className={styles.quoteBubble}>
        <span className={styles.speakerLabel}>
          {isInterviewee ? 'Interviewee' : 'Unravel'}
        </span>
        <p className={styles.quoteText}>{quote}</p>
        
        {(contextBefore || contextAfter) && (
          <button
            className={styles.expandButton}
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Collapse context' : 'Expand context'}
          >
            {isExpanded ? 'Hide context' : 'Show context'}
          </button>
        )}

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={styles.contextSection}
            >
              {contextBefore && (
                <div className={styles.contextBlock}>
                  <span className={styles.contextLabel}>Before:</span>
                  <p className={styles.contextText}>{contextBefore}</p>
                </div>
              )}
              {contextAfter && (
                <div className={styles.contextBlock}>
                  <span className={styles.contextLabel}>After:</span>
                  <p className={styles.contextText}>{contextAfter}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.controls}>
        <button
          className={styles.playButton}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        
        {isPlaying && (
          <motion.div
            className={styles.waveform}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: duration || 3, ease: 'linear' }}
          />
        )}

        {duration !== null && duration > 0 && (
          <span className={styles.duration}>{duration}s</span>
        )}

        <audio
          ref={audioRef}
          src={null} // No actual audio file - mockup only
          style={{ display: 'none' }}
        />
      </div>

      {conversationId && (
        <span className={styles.conversationId}>ID: {conversationId.slice(0, 12)}...</span>
      )}
    </div>
  );
};

export default Quote;

