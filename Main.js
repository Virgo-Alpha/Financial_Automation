// --- MAIN SCRIPT FILE ---
// Contains the main triggers and UI functions.

/**
 * Creates a custom menu in the spreadsheet when it's opened.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Stock Trading')
    .addItem('📈 Place New Trade Order', 'showTradeDialog')
    .addToUi();
}

/**
 * Main function to process incoming emails. 
 * Set up a time-driven trigger to run this every 5-10 minutes.
 */
function processAllEmails() {
  Logger.log("--- Starting email processing cycle ---");
  processPayslipEmails();
  processContractNoteEmails();
  Logger.log("--- Finished email processing cycle ---");
}
