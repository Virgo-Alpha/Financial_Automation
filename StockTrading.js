// --- STOCK TRADING UI AND LOGIC ---

/**
 * Shows the custom HTML dialog for placing a trade.
 */
function showTradeDialog() {
  const html = HtmlService.createHtmlOutputFromFile('Dialog.html')
      .setWidth(400)
      .setHeight(450);
  SpreadsheetApp.getUi().showModalDialog(html, 'Place a Stock Trade Order');
}

/**
 * Fetches the current stock price to populate the dialog.
 * This function is called from the client-side HTML.
 */
function getLiveStockPrice() {
  return getStockPrice(CONFIG.STOCK_TICKER);
}

/**
 * Processes the trade order submitted from the dialog.
 * @param {object} orderDetails An object from the dialog form.
 */
function placeTradeOrder(orderDetails) {
  const { tradeDirection, quantity, price } = orderDetails;
  
  const subject = `Trade Order: ${tradeDirection.toUpperCase()} ${quantity} ${CONFIG.STOCK_TICKER} @ ${price}`;
  const body = `
    Hello,

    Please execute the following trade order for my account (${CONFIG.CDS_ACCOUNT}):

    ----------------------------------
    Security Name:    ${CONFIG.STOCK_TICKER}
    Trade Direction:  ${tradeDirection}
    Number of Shares: ${quantity} Shares
    Price:            Market or MUR ${price}
    Validity:         Maximum 30 days
    ----------------------------------

    Thank you.
  `;

  try {
    // Send email to the broker and BCC self.
    GmailApp.sendEmail(CONFIG.BROKER_EMAIL, subject, body, {
      bcc: CONFIG.MY_EMAIL
    });
    
    // Log the transaction to the 'Transactions' sheet
    const transactionsSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Transactions");
    transactionsSheet.appendRow([new Date(), CONFIG.STOCK_TICKER, tradeDirection.toUpperCase(), quantity, price, "PLACED"]);
    
    return "✅ Success! Your trade order has been emailed to the broker and logged.";
  } catch (e) {
    Logger.log(`Failed to send trade email: ${e}`);
    return `❌ Error: Could not send the trade order. Please check the logs.`;
  }
}
