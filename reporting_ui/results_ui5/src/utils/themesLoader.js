/**
 * Load and index themes with claims data for Q1, Q2, Q4
 */

export const loadThemesData = async () => {
  try {
    const response = await fetch('/data/themes_with_claims.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading themes data:', error);
    return null;
  }
};

export const getThemesForQuestion = (themesData, questionId) => {
  if (!themesData || !themesData.questions) return [];
  
  const question = themesData.questions.find(q => q.question_id === questionId);
  return question ? question.themes : [];
};

export const getQuestionData = (themesData, questionId) => {
  if (!themesData || !themesData.questions) return null;
  
  return themesData.questions.find(q => q.question_id === questionId) || null;
};

