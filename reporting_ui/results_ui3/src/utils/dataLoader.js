/**
 * Loads and filters quantified codes data
 * @returns {Promise<Array>} Filtered codes with 2+ unique participants
 */
export async function loadFilteredCodes() {
  try {
    const response = await fetch('/data/quantified_codes.json');
    const data = await response.json();
    
    // Filter codes with 2 or more unique participants
    const filteredCodes = data.codes.filter(
      code => code.unique_participants >= 2
    );
    
    return filteredCodes;
  } catch (error) {
    console.error('Error loading quantified codes:', error);
    return [];
  }
}

