import { useEffect, useRef } from 'react';
import styles from './ReportBody.module.css';

function ReportBody({ data, onRegisterThemeAnchor }) {
  const themeRefs = useRef({});

  useEffect(() => {
    // Register all theme anchors after render
    Object.keys(themeRefs.current).forEach((themeId) => {
      if (themeRefs.current[themeId]) {
        onRegisterThemeAnchor(themeId, themeRefs.current[themeId]);
      }
    });
  }, [data, onRegisterThemeAnchor]);

  const projectName = data?.summary ? 'Synergy Week Student Research' : 'Research Report';

  return (
    <div className={styles.reportBody}>
      <div className={styles.content}>
        <h1 className={styles.title}>{projectName}</h1>
        
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Executive Summary</h2>
          <p className={styles.summaryText}>
            This report presents findings from research exploring student needs and aspirations 
            for professional development and self-discovery. The research identifies key themes 
            across four main research questions, revealing patterns in how students approach 
            personal growth, career planning, skill development, and preferred learning formats.
          </p>
        </section>

        {data?.questions?.map((question) => (
          <section key={question.question_id} className={styles.section}>
            <h2 className={styles.questionTitle}>{question.question_text}</h2>
            {question.question_description && (
              <p className={styles.questionDescription}>{question.question_description}</p>
            )}

            {question.themes?.map((theme) => (
              <div
                key={theme.theme_id}
                id={`theme-${question.question_id}-${theme.theme_id}`}
                ref={(el) => {
                  themeRefs.current[`${question.question_id}-${theme.theme_id}`] = el;
                }}
                className={styles.themeSection}
              >
                <h3 className={styles.themeTitle}>{theme.theme_name}</h3>
                <p className={styles.themeDescription}>{theme.theme_description}</p>
                {theme.design_implications && (
                  <div className={styles.implicationsBox}>
                    <p className={styles.implicationsText}>{theme.design_implications}</p>
                  </div>
                )}
              </div>
            ))}
          </section>
        ))}

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Conclusion</h2>
          <p className={styles.summaryText}>
            The research reveals that students value structured, scaffolded approaches to 
            self-discovery and career planning, particularly when facing transition moments. 
            Hands-on experimentation paired with translation supports (alumni stories, step plans) 
            proves most effective in helping students reach actionable direction. Social calibration 
            through peer and professional conversations also plays a crucial role in clarifying 
            values and career fit. These insights inform the design of meaningful Synergy Week 
            programming that addresses both immediate skill gaps and longer-term professional 
            development needs.
          </p>
        </section>
      </div>
    </div>
  );
}

export default ReportBody;

