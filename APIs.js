// --- EXTERNAL API CALLS ---

/**
 * Fetches the latest stock price from Financial Modeling Prep.
 * @param {string} ticker The stock symbol (e.g., "AAPL").
 * @returns {object|null} An object with price and volume, or null on error.
 */
function getStockPrice(ticker) {
  const apiKey = getApiKey();
  if (!apiKey) {
    Logger.log("API Key not found. Please run storeApiKey() first.");
    return null;
  }
  
  const url = `https://financialmodelingprep.com/api/v3/quote-short/${ticker}?apikey=${apiKey}`;
  
  try {
    const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    const responseCode = response.getResponseCode();
    const content = response.getContentText();

    if (responseCode === 200) {
      const data = JSON.parse(content);
      if (data && data.length > 0) {
        return { price: data[0].price, volume: data[0].volume };
      }
    }
    Logger.log(`API Error: Response code ${responseCode}. Content: ${content}`);
    return null;
  } catch (e) {
    Logger.log(`Failed to fetch stock price: ${e}`);
    return null;
  }
}
