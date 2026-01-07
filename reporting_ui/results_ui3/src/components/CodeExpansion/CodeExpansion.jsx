import React from 'react';
import styles from './CodeExpansion.module.css';

function CodeExpansion({ code }) {
  // Group applications by conversation_id to show unique participants
  const groupedByConversation = {};
  code.applications.forEach(app => {
    if (!groupedByConversation[app.conversation_id]) {
      groupedByConversation[app.conversation_id] = [];
    }
    groupedByConversation[app.conversation_id].push(app);
  });

  return (
    <div 
      className={styles.expansion}
      data-expansion
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      {code.code_definition && (
        <div className={styles.definition}>
          <h4 className={styles.definitionTitle}>Definition</h4>
          <p className={styles.definitionText}>{code.code_definition}</p>
        </div>
      )}
      
      <div className={styles.quotesSection}>
        <h4 className={styles.quotesTitle}>
          Quotes ({code.applications.length} total)
        </h4>
        <div className={styles.quotesList}>
          {code.applications.map((app, index) => (
            <div key={index} className={styles.quoteCard}>
              <div className={styles.quoteText}>
                "{app.utterance_text}"
              </div>
              <div className={styles.quoteReasoning}>
                <strong>Reasoning:</strong> {app.reasoning}
              </div>
              <div className={styles.quoteMetadata}>
                <span>Conversation: {app.conversation_id.slice(-8)}</span>
                {app.utterance_timestamp && (
                  <span>Time: {Math.round(app.utterance_timestamp)}s</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CodeExpansion;

