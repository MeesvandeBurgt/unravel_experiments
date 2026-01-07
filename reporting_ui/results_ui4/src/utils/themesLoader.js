/**
 * @typedef {Object} QuoteEvidence
 * @property {string} code_id
 * @property {string} conversation_id
 * @property {number} utterance_idx
 * @property {string} quote_text
 * @property {string} reasoning
 * @property {string} utterance_text
 * @property {number} utterance_timestamp
 * @property {string} code_name
 * @property {string} code_type
 */

/**
 * @typedef {Object} Evidence
 * @property {QuoteEvidence} anchor_quote
 * @property {QuoteEvidence} reinforcing_quote
 * @property {QuoteEvidence} contrasting_quote
 */

/**
 * @typedef {Object} Claim
 * @property {string} claim_id
 * @property {string} claim
 * @property {string} boundary
 * @property {number} grounded_in_participants
 * @property {string[]} supporting_patterns
 * @property {string} reasoning
 * @property {Evidence} evidence
 */

/**
 * @typedef {Object} Theme
 * @property {string} theme_id
 * @property {string} theme_name
 * @property {string} theme_description
 * @property {string} design_implications
 * @property {Claim[]} claims
 */

/**
 * @typedef {Object} Question
 * @property {string} question_id
 * @property {string} question_text
 * @property {string} question_description
 * @property {string} question_type
 * @property {Theme[]} themes
 */

/**
 * @typedef {Object} ThemesData
 * @property {Object} summary
 * @property {Question[]} questions
 */

/**
 * Loads and parses themes_with_claims.json from the public/data directory
 * @returns {Promise<ThemesData>}
 */
export async function loadThemesData() {
  try {
    const response = await fetch('/data/themes_with_claims.json');
    if (!response.ok) {
      throw new Error(`Failed to load themes data: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading themes data:', error);
    throw error;
  }
}

