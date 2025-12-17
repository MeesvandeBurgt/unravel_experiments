import React, { createContext, useContext, useState, useEffect } from 'react';
import researchConfig from '../../data/research_config.json';
import step1Extraction from '../../data/step1_extraction.json';
import step2Clusters from '../../data/step2_clusters.json';
import step3Synthesis from '../../data/step3_synthesis.json';
import finalReport from '../../data/final_report.json';

const ResearchContext = createContext(null);

export const ResearchProvider = ({ children }) => {
  const [data, setData] = useState({
    config: null,
    extraction: null,
    clusters: null,
    synthesis: null,
    finalReport: null,
    loading: true,
  });

  useEffect(() => {
    // Data is imported statically, so we can set it immediately
    setData({
      config: researchConfig,
      extraction: step1Extraction,
      clusters: step2Clusters,
      synthesis: step3Synthesis,
      finalReport: finalReport,
      loading: false,
    });
  }, []);

  // Helper functions
  const getQuestionById = (questionId) => {
    return data.config?.questions.find(q => q.id === questionId);
  };

  const getSynthesisByQuestion = (questionId) => {
    // Try synthesis first (step3_synthesis.json has nested structure)
    if (data.synthesis?.synthesis?.[questionId]) {
      return data.synthesis.synthesis[questionId];
    }
    // Try final report (final_report.json has questions array)
    if (data.finalReport?.questions) {
      const question = data.finalReport.questions.find(q => q.question_id === questionId);
      if (question) return question;
    }
    // Final report might also have synthesis structure
    if (data.finalReport?.synthesis?.[questionId]) {
      return data.finalReport.synthesis[questionId];
    }
    return null;
  };

  const getClustersByQuestion = (questionId) => {
    return data.clusters?.clusters?.[questionId];
  };

  const getExtractionByQuestion = (questionId) => {
    if (!data.extraction?.extractions) return [];
    return data.extraction.extractions
      .map(extraction => extraction.questions.find(q => q.question_id === questionId))
      .filter(Boolean);
  };

  const getTotalParticipants = () => {
    // Get from first question's clusters
    const firstQuestion = data.config?.questions?.[0]?.id;
    if (firstQuestion && data.clusters?.clusters?.[firstQuestion]) {
      return data.clusters.clusters[firstQuestion].total_participants || 0;
    }
    return 0;
  };

  const getTotalQuotes = () => {
    if (!data.extraction?.extractions) return 0;
    let count = 0;
    data.extraction.extractions.forEach(extraction => {
      extraction.questions?.forEach(question => {
        question.answers?.forEach(answer => {
          count += answer.quotes?.length || 0;
        });
      });
    });
    return count;
  };

  const value = {
    ...data,
    getQuestionById,
    getSynthesisByQuestion,
    getClustersByQuestion,
    getExtractionByQuestion,
    getTotalParticipants,
    getTotalQuotes,
  };

  return (
    <ResearchContext.Provider value={value}>
      {children}
    </ResearchContext.Provider>
  );
};

export const useResearch = () => {
  const context = useContext(ResearchContext);
  if (!context) {
    throw new Error('useResearch must be used within ResearchProvider');
  }
  return context;
};

