// --- API KEY MANAGEMENT ---
// Use this file to securely store and retrieve your API key.

/**
 * Stores the API key in PropertiesService. 
 * Run this function ONCE MANUALLY from the editor after pasting your key.
 */
function storeApiKey() {
  const scriptProperties = PropertiesService.getScriptProperties();
  // !!! PASTE YOUR API KEY HERE !!!
  scriptProperties.setProperty('FINANCE_API_KEY', '2fTC8bVZE0C9fzkI6ZHiyIZyo3Pbrqvq');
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
