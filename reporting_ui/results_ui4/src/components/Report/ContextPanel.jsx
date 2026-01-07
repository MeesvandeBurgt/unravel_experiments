import { useEffect, useState, useRef } from 'react';
import ClaimGroup from './ClaimGroup';
import TaxonomyBlock from './TaxonomyBlock';
import styles from './ContextPanel.module.css';

function ContextPanel({ data, themeAnchors, onOpenClaimModal, onOpenQuoteModal }) {
  const [anchorPositions, setAnchorPositions] = useState({});
  const panelRef = useRef(null);

  useEffect(() => {
    const updatePositions = () => {
      if (!panelRef.current || Object.keys(themeAnchors).length === 0) return;
      
      const positions = {};
      const leftColumn = document.querySelector('[class*="reportBody"]');
      if (!leftColumn) return;
      
      Object.keys(themeAnchors).forEach((themeKey) => {
        const element = themeAnchors[themeKey];
        if (element) {
          const elementRect = element.getBoundingClientRect();
          const leftColumnRect = leftColumn.getBoundingClientRect();
          
          // Calculate relative position: how far down the left column the element is
          const relativeTop = elementRect.top - leftColumnRect.top + leftColumn.scrollTop;
          // Position context block to align with theme start
          positions[themeKey] = Math.max(0, relativeTop - 3 * 16); // Subtract padding (3rem = 48px)
        }
      });
      setAnchorPositions(positions);
    };

    // Initial update
    const timeoutId = setTimeout(updatePositions, 100);
    
    // Update on scroll and resize
    const handleScroll = () => {
      requestAnimationFrame(updatePositions);
    };
    
    const leftColumn = document.querySelector('[class*="reportBody"]');
    if (leftColumn) {
      leftColumn.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('resize', updatePositions);
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });

    return () => {
      clearTimeout(timeoutId);
      if (leftColumn) {
        leftColumn.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', updatePositions);
      window.removeEventListener('scroll', handleScroll, { capture: true });
    };
  }, [themeAnchors]);

  if (!data || !data.questions) {
    return <div className={styles.contextPanel} />;
  }

  // Collect all themes with their question context
  const themesWithContext = [];
  data.questions.forEach((question) => {
    question.themes?.forEach((theme) => {
      if (theme.claims && theme.claims.length > 0) {
        themesWithContext.push({
          theme,
          questionId: question.question_id,
          anchorKey: `${question.question_id}-${theme.theme_id}`,
        });
      }
    });
  });

  return (
    <div ref={panelRef} className={styles.contextPanel}>
      <div className={styles.contextContent}>
        {themesWithContext.map(({ theme, anchorKey }) => {
          const topOffset = anchorPositions[anchorKey] || 0;
          return (
            <div
              key={theme.theme_id}
              className={styles.contextBlock}
              style={{ marginTop: topOffset > 0 ? `${topOffset}px` : '0' }}
            >
              {theme.claims.map((claim) => (
                <ClaimGroup
                  key={claim.claim_id}
                  claim={claim}
                  themeId={theme.theme_id}
                  onOpenClaimModal={onOpenClaimModal}
                  onOpenQuoteModal={onOpenQuoteModal}
                />
              ))}
              {/* Stub taxonomy block for first theme of first question */}
              {theme.theme_id === 'theme_1' && (
                <TaxonomyBlock />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ContextPanel;

