import React from 'react';
import QuoteCard from '../QuoteCard/QuoteCard';
import styles from './InterviewView.module.css';

function InterviewView({ conversationId, researchData, onNavigateToQuestion }) {
  const interview = researchData?.interviews?.get(conversationId);

  if (!interview) {
    return (
      <div className={styles.interviewView}>
        <p>Interview not found.</p>
      </div>
    );
  }

  // Build narrative from all answer_text
  const narrativeParts = [];
  const allQuotes = [];

  interview.questions?.forEach((question) => {
    question.answers?.forEach((answer) => {
      if (answer.answer_text) {
        narrativeParts.push(answer.answer_text);
      }
      if (answer.quotes && answer.quotes.length > 0) {
        answer.quotes.forEach((quote) => {
          allQuotes.push({
            ...quote,
            question_id: question.question_id,
            answer_text: answer.answer_text
          });
        });
      }
    });
  });

  const narrative = narrativeParts.join(' ');

  // Get question texts for context
  const questionMap = new Map();
  researchData?.researchConfig?.questions?.forEach((q) => {
    questionMap.set(q.id, q);
  });

  return (
    <div className={styles.interviewView}>
      <header className={styles.header}>
        <h1 className={styles.title}>Interview</h1>
        <div className={styles.interviewId}>{conversationId}</div>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Narrative</h2>
        <div className={styles.narrative}>
          {narrative || <em>No narrative available for this interview.</em>}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Quotes ({allQuotes.length})
        </h2>
        <div className={styles.quotesList}>
          {allQuotes.map((quote, index) => {
            const question = questionMap.get(quote.question_id);
            return (
              <div key={index} className={styles.quoteWrapper}>
                {question && (
                  <div className={styles.quoteContext}>
                    <span className={styles.questionLabel}>
                      {quote.question_id.toUpperCase()}
                    </span>
                    <span className={styles.questionText}>
                      {question.text}
                    </span>
                  </div>
                )}
                <QuoteCard
                  quote={{
                    quote: quote.text,
                    text: quote.text,
                    start_time: quote.start_time,
                    end_time: quote.end_time,
                    conversation_id: conversationId
                  }}
                  conversationId={conversationId}
                  onNavigateToInterview={null}
                  showContext={false}
                />
                {quote.answer_text && (
                  <div className={styles.answerContext}>
                    <strong>Answer context:</strong> {quote.answer_text}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {allQuotes.length === 0 && (
          <p className={styles.noQuotes}>No quotes available for this interview.</p>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Questions Covered</h2>
        <div className={styles.questionsList}>
          {interview.questions?.map((question) => {
            const questionConfig = questionMap.get(question.question_id);
            return (
              <div key={question.question_id} className={styles.questionItem}>
                <div className={styles.questionItemHeader}>
                  <span className={styles.questionId}>
                    {question.question_id.toUpperCase()}
                  </span>
                  <span className={styles.answerCount}>
                    {question.answers?.length || 0} answers
                  </span>
                </div>
                {questionConfig && (
                  <h3 className={styles.questionText}>{questionConfig.text}</h3>
                )}
                <div className={styles.answersList}>
                  {question.answers?.map((answer, idx) => (
                    <div key={idx} className={styles.answerItem}>
                      <p className={styles.answerText}>{answer.answer_text}</p>
                      {answer.quotes && answer.quotes.length > 0 && (
                        <span className={styles.quoteCount}>
                          {answer.quotes.length} quote{answer.quotes.length !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default InterviewView;