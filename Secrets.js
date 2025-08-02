// --- API KEY MANAGEMENT ---
// Use this file to securely store and retrieve your API key.

/**
 * Stores the API key in PropertiesService. 
 * Run this function ONCE MANUALLY from the editor after pasting your key.
 */
function storeApiKey() {
  const scriptProperties = PropertiesService.getScriptProperties();
  // !!! PASTE YOUR API KEY HERE IN THE SECOND STRING !!!
  scriptProperties.setProperty('FINANCE_API_KEY', 'YOUR_FINANCIAL_MODELING_PREP_API_KEY');
  Logger.log("API Key has been stored securely.");
}

/**
 * Retrieves the stored API key.
 * @returns {string} The API key.
 */
function getApiKey() {
  const scriptProperties = PropertiesService.getScriptProperties();
  return scriptProperties.getProperty('FINANCE_API_KEY');
}
