// Data loader utility to load and merge all JSON files
/**
 * Loads and merges all research data files
 * @returns {Promise<Object>} Merged data structure with lookup maps
 */
export async function loadResearchData() {
  // Load JSON files using fetch (works better with Vite)
  const [finalReportRes, step1Res, step2Res, step3Res, researchConfigRes] = await Promise.all([
    fetch('/data/final_report.json'),
    fetch('/data/step1_extraction.json'),
    fetch('/data/step2_clusters.json'),
    fetch('/data/step3_synthesis.json'),
    fetch('/data/research_config.json')
  ]);

  const finalReportData = await finalReportRes.json();
  const step1Data = await step1Res.json();
  const step2Data = await step2Res.json();
  const step3Data = await step3Res.json();
  const researchConfigData = await researchConfigRes.json();
  // Create lookup maps for efficient navigation
  const interviewMap = new Map(); // conversation_id -> interview data
  const questionClusterMap = new Map(); // question_id -> clusters with merged quotes
  const clusterQuoteMap = new Map(); // "question_id:cluster_id" -> quotes array

  // Process step1_extraction.json - individual interviews
  step1Data.extractions.forEach(extraction => {
    interviewMap.set(extraction.conversation_id, extraction);
  });

  // Process step2_clusters.json - cluster quotes
  Object.keys(step2Data.clusters).forEach(questionId => {
    const questionClusters = step2Data.clusters[questionId];
    questionClusters.clusters.forEach(cluster => {
      const key = `${questionId}:${cluster.cluster_id}`;
      clusterQuoteMap.set(key, cluster.answers || []);
    });
  });

  // Process step3_synthesis.json and merge with step2 quotes
  const questionsData = {};
  Object.keys(step3Data.synthesis).forEach(questionId => {
    const synthesis = step3Data.synthesis[questionId];
    const clusters = synthesis.clusters.map(cluster => {
      // Get additional quotes from step2
      const step2Key = `${questionId}:${cluster.cluster_id}`;
      const step2Quotes = clusterQuoteMap.get(step2Key) || [];
      
      // Merge step3 key_quotes with step2 quotes
      const mergedQuotes = [...(cluster.key_quotes || [])];
      
      // Add step2 quotes that aren't already in key_quotes
      step2Quotes.forEach(answer => {
        answer.quotes.forEach(quote => {
          // Check if quote already exists (simple text matching)
          const exists = mergedQuotes.some(q => 
            q.quote === quote.text || 
            (q.text && q.text === quote.text)
          );
          if (!exists) {
            mergedQuotes.push({
              quote: quote.text,
              text: quote.text,
              start_time: quote.start_time,
              end_time: quote.end_time,
              conversation_id: answer.conversation_id,
              context_before: '',
              context_after: ''
            });
          }
        });
      });

      return {
        ...cluster,
        mergedQuotes: mergedQuotes
      };
    });

    questionsData[questionId] = {
      ...synthesis,
      clusters: clusters
    };
  });

  // Get all conversation IDs
  const conversationIds = Array.from(interviewMap.keys());

  return {
    researchConfig: researchConfigData,
    finalReport: finalReportData,
    questions: questionsData,
    interviews: interviewMap,
    conversationIds: conversationIds,
    metadata: finalReportData.metadata,
    pipelineMetadata: finalReportData.pipeline_metadata
  };
}

export default loadResearchData;