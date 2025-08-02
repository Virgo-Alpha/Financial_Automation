# 💰 Personal Finance Automation Hub for Google Workspace

## 📘 Introduction and Description

This Google Apps Script project transforms your **Google Workspace** into a powerful, automated hub for managing **personal finances** and **stock market investments**. By integrating directly with **Gmail**, **Google Sheets**, and **Google Drive**, it automates the tedious tasks of processing financial documents and placing trade orders, allowing you to manage your portfolio with ease.

The script monitors your **Gmail** for important financial documents like **payslips** and **broker contract notes**. When a document arrives, it is automatically processed, saved, and you are notified with actionable insights. Furthermore, it adds a custom user interface directly into a **Google Sheet**, enabling you to place stock trade orders via email with a single click.

---

## 🌟 Core Features

* 🤖 **Automated Payslip Processing**
  Detects incoming payslip emails, saves the PDF attachment to Google Drive, and notifies you with an investment suggestion based on the latest stock price.

* 📈 **Stock Price Integration**
  Uses the **Financial Modeling Prep API** to fetch real-time stock prices.

* 🖱️ **Interactive Trade Orders**
  Adds a custom menu and dialog box to your Google Sheet to place buy/sell orders for stocks, which are then emailed directly to your broker.

* 🧾 **Transaction Logging**
  Automatically logs placed trade orders in a dedicated transaction sheet for easy tracking.

* 📂 **Contract Note Handling**
  Detects incoming contract note emails, saves the attachment, and sends you a reminder to log the transaction details.

* 🔐 **Secure API Key Management**
  Uses Google's `PropertiesService` to securely store sensitive information like API keys.

---

## 🛠️ Prerequisites

Before you begin, make sure you have the following:

* A Google Account (e.g., a Gmail address).
* A free API key from [Financial Modeling Prep](https://site.financialmodelingprep.com/developer/docs/).
* Basic knowledge of how to navigate **Google Sheets** and **Google Drive**.

---

## 📂 Project Structure

This project is split into multiple files for better organization. Here's what each file does:

* `Main.gs`: The entry point of the project. It contains the `onOpen()` function to create the custom menu and the main `processAllEmails()` function that the trigger runs.
* `Config.gs`: A centralized file for all your personal settings and configuration variables. This is the main file you will edit.
* `Secrets.gs`: Handles the secure storage and retrieval of your API key using `PropertiesService`.
* `GmailProcessing.gs`: Contains all the logic for searching your Gmail, processing payslips and contract notes, and saving attachments.
* `StockTrading.gs`: Manages the custom UI (dialog box) and the logic for placing trade orders via email.
* `APIs.gs`: Contains the function for making external API calls to fetch stock prices.
* `Dialog.html`: The HTML, CSS, and client-side JavaScript for the custom trade order dialog box.

---

## ⚙️ Setup and Installation

### Step 1: Prepare Your Google Workspace

1. **Create a Google Sheet**
   Create a new Google Sheet and name it `My Stock Portfolio`.

2. **Create Tabs**
   Inside this sheet, create two tabs:

   * `Trading`
   * `Transactions`

3. **Set Up Trading Sheet**
   In the `Trading` tab, create two headers:

   * `Month` (in A1)
   * `Payslip Received` (in B1)
     Format column B as checkboxes (Insert > Checkbox).

4. **Set Up Transactions Sheet**
   In the `Transactions` tab, create these headers:

   * `Date`, `Ticker`, `Type`, `Quantity`, `Price`, `Status`

5. **Create a Google Drive Folder**
   Create a folder in Google Drive to store your financial documents.
   Right-click the folder and get its **ID** from the URL (the long string of characters at the end).

---

### Step 2: Set Up the Google Apps Script Project

1. **Open the Script Editor**
   In your Google Sheet, go to:
   `Extensions > Apps Script`

2. **Create & Copy Files**
   Create all the files listed in the **Project Structure** section. Copy and paste the code for each into the corresponding file.

3. **Enable Drive API**
   In the script editor, click the `+` icon next to "Services", select **Drive API**, and click **Add**.

---

### Step 3: Configure the Script

1. **Update Config.gs**
   Open `Config.gs` and carefully update all placeholder values with your personal information.

2. **Store API Key**
   Open `Secrets.gs`, paste your API key into the `storeApiKey()` function, and manually run this function once from the script editor.

3. **Set Up Trigger**

   * Go to the **Triggers** tab (clock icon).
   * Click `+ Add Trigger`
   * Configure it to run the `processAllEmails` function on a **Time-driven** trigger every 10 minutes.
   * Save the trigger and **grant the necessary permissions** when prompted.

---

## ▶️ How to Use

### 🌀 Automated Workflows

The script runs automatically **every 10 minutes**.

* **When a payslip arrives:**
  The script saves the PDF, checks the box in your `Trading` sheet, and sends you a notification email with an investment suggestion.

* **When a contract note arrives:**
  The script saves the PDF and sends you a reminder email to log the transaction details.

---

### 🛒 Placing a Trade

1. Open the `My Stock Portfolio` Google Sheet and reload the page.
2. Go to the custom menu:
   `Stock Trading > 📈 Place New Trade Order`
3. Fill in the dialog box and click **Place Order**.
   The order will be emailed to your broker and logged in the `Transactions` sheet.

---

## 🗃️ Version Control with GitHub (Optional)

You can manage your script's code using **Git and GitHub** with Google's **clasp** command-line tool.

### Installation & Setup

1. **Install clasp**
   Requires Node.js. In your terminal, run:

   ```
   npm install -g @google/clasp
   ```

2. **Login**
   Run:

   ```
   clasp login
   ```

   and authorize it with your Google account.

3. **Enable API**
   Enable the **Apps Script API** in your Google Cloud console settings.

4. **Clone Project**
   In your terminal, navigate to your project folder and run:

   ```
   clasp clone "YOUR_SCRIPT_ID"
   ```

   You can find the **Script ID** in the Apps Script editor under:
   `Project Settings (⚙️)`

5. **Push Changes**
   After making changes locally, run:

   ```
   clasp push
   ```

   to upload them back to your Apps Script project.

---

## ⚠️ Limitations

* **PDF Parsing**
  This script **cannot read** the content of PDF files. It can only save them. You must manually enter the details from your contract notes into the `Transactions` sheet.

* **Execution Time**
  Scripts are limited to a **6-minute execution time**. This should not be an issue for this project but is a factor in larger-scale automations.

* **API Quotas**
  The script is subject to **Google’s daily quotas** for sending emails and making API calls.

---

## 💬 Feedback and Contributions

This is a personal project, but **feedback and suggestions are always welcome**!

If you encounter a bug or have an idea for a new feature, please **open an issue** on the GitHub repository.

When reporting a bug, please include:

* A clear description of the issue.
* Steps to reproduce the bug.
* Any relevant error messages from the Apps Script logs.
