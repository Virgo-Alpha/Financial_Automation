// --- EMAIL PROCESSING LOGIC ---

/**
 * Processes payslip emails, saves the attachment, and sends a notification.
 */
function processPayslipEmails() {
  const query = `from:"${CONFIG.PAYSLIP_SENDER}" subject:("${CONFIG.PAYSLIP_SUBJECT_CONTAINS}") is:unread`;
  Logger.log(`Searching for payslips with query: "${query}"`);

  const threads = GmailApp.search(query);
  if (threads.length === 0) return;

  for (const thread of threads) {
    const message = thread.getMessages()[0]; // Process first message
    if (message.isUnread()) {
      // 1. Save attachment
      const attachment = message.getAttachments()[0];
      if (attachment && attachment.getContentType() === 'application/pdf') {
        const folder = DriveApp.getFolderById(CONFIG.FINANCE_FOLDER_ID);
        folder.createFile(attachment.copyBlob());
        Logger.log(`Saved payslip: ${attachment.getName()}`);
      }
      
      // 2. Get stock price and calculate investment
      const stockData = getStockPrice(CONFIG.STOCK_TICKER);
      let investmentInfo = "Could not retrieve stock price at this time.";
      if (stockData) {
        const investmentAmount = CONFIG.MONTHLY_SALARY * CONFIG.INVESTMENT_PERCENTAGE;
        const sharesToBuy = Math.floor(investmentAmount / stockData.price);
        investmentInfo = `The current price of ${CONFIG.STOCK_TICKER} is $${stockData.price.toFixed(2)}.
With 20% of your salary ($${investmentAmount.toFixed(2)}), you could buy approximately ${sharesToBuy} shares.`;
      }

      // 3. Send notification email
      const subject = "✅ Your Payslip Has Been Processed";
      const body = `Hello,\n\nYour payslip has been saved to Google Drive.\n\n${investmentInfo}\n\nThank you.`;
      GmailApp.sendEmail(CONFIG.MY_EMAIL, subject, body);
      
      // 4. Mark as read and check the box in the sheet
      thread.markRead();
      updateMonthlyChecklist();
    }
  }
}

/**
 * Processes contract note emails.
 */
function processContractNoteEmails() {
  const query = `from:"${CONFIG.CONTRACT_NOTE_SENDER}" subject:("${CONFIG.CONTRACT_NOTE_SUBJECT_CONTAINS}") is:unread`;
  Logger.log(`Searching for contract notes with query: "${query}"`);
  
  const threads = GmailApp.search(query);
  if (threads.length === 0) return;

  for (const thread of threads) {
     const message = thread.getMessages()[0];
     if (message.isUnread()) {
        const attachment = message.getAttachments()[0];
        if (attachment) {
           const folder = DriveApp.getFolderById(CONFIG.FINANCE_FOLDER_ID);
           folder.createFile(attachment.copyBlob());
           Logger.log(`Saved contract note: ${attachment.getName()}`);
        }
       
        // As we can't parse the PDF, we notify the user to update the sheet.
        const subject = "📝 Action Required: Log Your Recent Trade";
        const body = `Hello,\n\nA new contract note has been saved to your Drive.\n\nPlease open your 'My Stock Portfolio' spreadsheet and log the details of this transaction in the 'Transactions' tab.\n\nThank you.`;
        GmailApp.sendEmail(CONFIG.MY_EMAIL, subject, body);
       
        thread.markRead();
     }
  }
}

/**
 * Finds the current month/year row in the 'Trading' sheet and checks the box.
 */
function updateMonthlyChecklist() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Trading");
  const data = sheet.getDataRange().getValues();
  const now = new Date();
  const monthYear = Utilities.formatDate(now, Session.getScriptTimeZone(), "MMMM yyyy");

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === monthYear) {
      sheet.getRange(i + 1, 2).check(); // Check the box in column B
      break;
    }
  }
}
