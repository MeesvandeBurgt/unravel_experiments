/**
 * Compute unique participant counts and sorting for Q3 taxonomy
 */

export const loadTaxonomyData = async () => {
  try {
    const response = await fetch('/data/step5_final_taxonomy.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading taxonomy data:', error);
    return null;
  }
};

/**
 * Extract unique participant IDs from quotes in a code
 */
const getUniqueParticipantsFromCode = (code) => {
  if (!code.quotes || code.quotes.length === 0) return new Set();
  
  const participants = new Set();
  code.quotes.forEach(quote => {
    // Extract participant ID from conversation_id if available
    // For now, we'll use conversation_id as a proxy for participant
    if (quote.conversation_id) {
      participants.add(quote.conversation_id);
    }
  });
  
  return participants;
};

/**
 * Calculate unique participant count for a cluster
 * Sum of all code participant sets, de-duplicated
 */
export const getClusterParticipantCount = (cluster) => {
  if (!cluster.codes || cluster.codes.length === 0) return 0;
  
  const allParticipants = new Set();
  cluster.codes.forEach(code => {
    const codeParticipants = getUniqueParticipantsFromCode(code);
    codeParticipants.forEach(p => allParticipants.add(p));
  });
  
  return allParticipants.size;
};

/**
 * Get participant count for a single code
 */
export const getCodeParticipantCount = (code) => {
  const participants = getUniqueParticipantsFromCode(code);
  return participants.size;
};

/**
 * Sort clusters by unique participant count (descending)
 */
export const sortClustersByFrequency = (clusters) => {
  return [...clusters].sort((a, b) => {
    const countA = getClusterParticipantCount(a);
    const countB = getClusterParticipantCount(b);
    return countB - countA;
  });
};

/**
 * Get all codes from all clusters, sorted by participant count
 */
export const getAllCodesSorted = (clusters) => {
  const allCodes = [];
  
  clusters.forEach(cluster => {
    cluster.codes.forEach(code => {
      allCodes.push({
        ...code,
        clusterName: cluster.cluster_name,
        clusterId: cluster.cluster_id
      });
    });
  });
  
  return allCodes.sort((a, b) => {
    const countA = getCodeParticipantCount(a);
    const countB = getCodeParticipantCount(b);
    return countB - countA;
  });
};

