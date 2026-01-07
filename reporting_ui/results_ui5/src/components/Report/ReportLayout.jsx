import React, { useState, useEffect } from 'react';
import ReportText from './ReportText';
import ThemesWithClaims from '../Insights/ThemesWithClaims';
import TaxonomyExplorer from '../Insights/TaxonomyExplorer';
import { loadThemesData, getThemesForQuestion } from '../../utils/themesLoader';
import { loadTaxonomyData } from '../../utils/taxonomy';

/**
 * Section header component with research question
 */
const SectionHeader = ({ questionNumber, questionText, sectionType = 'question' }) => {
  if (sectionType === 'question' && !questionText) return null;
  
  return (
    <div className="mb-10 pt-12 pb-8 border-t-2 border-[#E5E7EB]">
      {sectionType === 'question' && questionText && (
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full mb-4">
            <span className="text-xs font-medium text-[#6B7280] uppercase tracking-wide">
              Research Question {questionNumber}
            </span>
          </div>
          <p className="text-lg text-[#6B7280] leading-relaxed font-normal">
            {questionText}
          </p>
        </div>
      )}
    </div>
  );
};

/**
 * Insight explanation component
 */
const InsightExplanation = ({ type }) => {
  if (type === 'themes') {
    return (
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <p className="text-sm text-[#6B7280] leading-relaxed">
          These themes answer the research question by identifying patterns in how students think and what they value.
        </p>
      </div>
    );
  }
  if (type === 'clustered-answers') {
    return (
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <p className="text-sm text-[#6B7280] leading-relaxed">
          These are specific answers given by participants, clustered by groups to show common responses.
        </p>
      </div>
    );
  }
  return null;
};

/**
 * Section row component: text on left (3/5), insights on right (2/5)
 * Both aligned to top of the row
 */
const SectionRow = ({ children, insights, questionNumber, questionText, insightType = 'themes' }) => (
  <div className="md:grid md:grid-cols-5 md:gap-8 md:items-start mb-24">
    {/* Report Text Column (3/5) */}
    <div className="md:col-span-3">
      <SectionHeader
        questionNumber={questionNumber}
        questionText={questionText}
        sectionType="question"
      />
      <div className="mt-6">
        {children}
      </div>
    </div>
    {/* Insights Column (2/5) */}
    <div className="md:col-span-2 mt-8 md:mt-0">
      <div className="pt-12">
        {insights && (
          <>
            <InsightExplanation type={insightType} />
            {insights}
          </>
        )}
      </div>
    </div>
  </div>
);

/**
 * Section row for text-only sections (no insights)
 */
const TextOnlySection = ({ children }) => (
  <div className="md:grid md:grid-cols-5 md:gap-8 mb-24">
    <div className="md:col-span-3">
      {children}
    </div>
    <div className="md:col-span-2" />
  </div>
);

const ReportLayout = () => {
  const [themesData, setThemesData] = useState(null);
  const [taxonomyData, setTaxonomyData] = useState(null);
  const [reportSections, setReportSections] = useState({});
  const [researchConfig, setResearchConfig] = useState(null);

  useEffect(() => {
    // Load themes data
    loadThemesData().then(setThemesData);
    
    // Load taxonomy data
    loadTaxonomyData().then(setTaxonomyData);

    // Load research config to get question texts
    fetch('/data/research_config.json')
      .then(res => res.json())
      .then(data => setResearchConfig(data))
      .catch(err => console.error('Error loading research config:', err));

    // Load markdown content
    const loadMarkdown = async (section) => {
      try {
        // Try fetching from public folder
        const response = await fetch(`/src/content/report/${section}.md`);
        if (response.ok) {
          const text = await response.text();
          setReportSections(prev => ({ ...prev, [section]: text }));
        } else {
          // Fallback: try importing as raw module
          try {
            const module = await import(`../../content/report/${section}.md?raw`);
            setReportSections(prev => ({ ...prev, [section]: module.default }));
          } catch (importError) {
            console.error(`Error loading ${section}:`, importError);
          }
        }
      } catch (error) {
        console.error(`Error loading ${section}:`, error);
      }
    };

    const sections = ['introduction', 'q1', 'q2', 'q3', 'q4', 'conclusion'];
    sections.forEach(loadMarkdown);
  }, []);

  const q1Themes = themesData ? getThemesForQuestion(themesData, 'q1') : [];
  const q2Themes = themesData ? getThemesForQuestion(themesData, 'q2') : [];
  const q4Themes = themesData ? getThemesForQuestion(themesData, 'q4') : [];

  // Helper to get question text by ID
  const getQuestionText = (questionId) => {
    if (!researchConfig || !researchConfig.questions) return null;
    const question = researchConfig.questions.find(q => q.id === questionId);
    return question ? question.text : null;
  };

  // Helper to get question number from ID
  const getQuestionNumber = (questionId) => {
    return questionId.replace('q', '');
  };

  return (
    <div className="px-6 md:px-12 space-y-0">
      {/* Introduction - no insights */}
      {reportSections.introduction && (
        <TextOnlySection>
          <ReportText content={reportSections.introduction} />
        </TextOnlySection>
      )}

      {/* Q1 - with themes */}
      {reportSections.q1 && (
        <SectionRow
          questionNumber={getQuestionNumber('q1')}
          questionText={getQuestionText('q1')}
          insightType="themes"
          insights={
            q1Themes.length > 0 ? (
              <ThemesWithClaims themes={q1Themes} questionId="q1" />
            ) : null
          }
        >
          <ReportText content={reportSections.q1} />
        </SectionRow>
      )}

      {/* Q2 - with themes */}
      {reportSections.q2 && (
        <SectionRow
          questionNumber={getQuestionNumber('q2')}
          questionText={getQuestionText('q2')}
          insightType="themes"
          insights={
            q2Themes.length > 0 ? (
              <ThemesWithClaims themes={q2Themes} questionId="q2" />
            ) : null
          }
        >
          <ReportText content={reportSections.q2} />
        </SectionRow>
      )}

      {/* Q3 - with clustered answers explorer */}
      {reportSections.q3 && (
        <SectionRow
          questionNumber={getQuestionNumber('q3')}
          questionText={getQuestionText('q3')}
          insightType="clustered-answers"
          insights={
            taxonomyData ? (
              <TaxonomyExplorer taxonomyData={taxonomyData} />
            ) : null
          }
        >
          <ReportText content={reportSections.q3} />
        </SectionRow>
      )}

      {/* Q4 - with themes */}
      {reportSections.q4 && (
        <SectionRow
          questionNumber={getQuestionNumber('q4')}
          questionText={getQuestionText('q4')}
          insightType="themes"
          insights={
            q4Themes.length > 0 ? (
              <ThemesWithClaims themes={q4Themes} questionId="q4" />
            ) : null
          }
        >
          <ReportText content={reportSections.q4} />
        </SectionRow>
      )}

      {/* Conclusion - no insights */}
      {reportSections.conclusion && (
        <TextOnlySection>
          <ReportText content={reportSections.conclusion} />
        </TextOnlySection>
      )}
    </div>
  );
};

export default ReportLayout;
