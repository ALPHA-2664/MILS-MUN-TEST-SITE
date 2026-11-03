/**
 * ============================================================================
 * MILSMUN 2026–2027 OFFICIAL REGISTRATION BACKEND (Google Apps Script)
 * ============================================================================
 * 
 * Conference: MILSMUN 2026–2027 (4–6 February 2027)
 * Author: MILSMUN Secretariat & Tech Team
 * 
 * INSTRUCTIONS TO DEPLOY:
 * 1. Open Google Drive (drive.google.com).
 * 2. Click "+ New" > "More" > "Google Apps Script".
 * 3. Delete any default code in Code.gs, paste this entire file, and click Save (Floppy icon).
 * 4. Click "Deploy" (top right) > "New deployment".
 * 5. Select type: "Web app".
 *    - Description: "MILSMUN 2026-2027 Registration API"
 *    - Execute as: "Me (your email)"
 *    - Who has access: "Anyone" (CRITICAL: this allows Vercel / frontend to forward submissions)
 * 6. Click "Deploy", review permissions, authorize access with your Google account.
 * 7. Copy the "Web app URL" (starts with https://script.google.com/macros/s/...)
 * 8. Paste this Web app URL into your Vercel environment variables as GOOGLE_APPS_SCRIPT_URL
 *    (or enter it in the website's Admin Portal).
 * ============================================================================
 */

// CONFIGURATION CONSTANTS
var CONFIG = {
  PARENT_FOLDER_NAME: "MILSMUN 2026–2027 REGISTRATIONS",
  SPREADSHEET_NAME: "MILSMUN Delegate Registration Database",
  TRANSACTIONS_FOLDER_NAME: "PAYMENT TRANSACTIONS",
  SHARED_SECRET: "milsmun-secure-key-2027", // Optional shared secret for verification
  DEFAULT_STATUS: "PENDING PAYMENT VERIFICATION"
};

// 20 SPREADSHEET HEADERS REQUIRED
var HEADERS = [
  "Registration ID",
  "Submission Date and Time",
  "Date of Birth",
  "Full Name",
  "Phone Number",
  "Email",
  "Emergency Contact Name and Number",
  "School Name",
  "Grade Level",
  "Allergies or Health Concerns",
  "Previous MUN Experience",
  "Number of Previous Conferences",
  "Previous Conference Names",
  "Previous Committees",
  "Previous Positions",
  "Previous Experience Description",
  "Registration Fee",
  "Payment Method",
  "Transaction Screenshot Google Drive Link",
  "Registration Status"
];

/**
 * Handle HTTP GET Requests (Health Check & Connection Verification)
 */
function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "health";
  
  if (action === "ping" || action === "health") {
    return jsonResponse({
      status: "online",
      message: "MILSMUN 2026–2027 Google Apps Script Backend is active and operational.",
      timestamp: new Date().toISOString(),
      conference: "MILSMUN 2026–2027 (4–6 February 2027)"
    });
  }
  
  return jsonResponse({
    status: "ok",
    service: "MILSMUN Registration Service"
  });
}

/**
 * Handle HTTP POST Requests (Delegate Registration & File Upload)
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    // Wait for up to 30 seconds for concurrent requests
    lock.waitLock(30000);
    
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ success: false, error: "Empty request payload." }, 400);
    }
    
    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({ success: false, error: "Invalid JSON format: " + parseErr.message }, 400);
    }
    
    // Validate Shared Secret if provided in request or config
    if (CONFIG.SHARED_SECRET && data.secret && data.secret !== CONFIG.SHARED_SECRET) {
      return jsonResponse({ success: false, error: "Unauthorized: Invalid backend secret." }, 401);
    }
    
    // Server-side validation of mandatory fields
    var requiredFields = ["fullName", "email", "phoneNumber", "dateOfBirth", "schoolName", "gradeLevel"];
    for (var i = 0; i < requiredFields.length; i++) {
      var field = requiredFields[i];
      if (!data[field] || String(data[field]).trim() === "") {
        return jsonResponse({ success: false, error: "Missing required field: " + field }, 400);
      }
    }
    
    // Basic email sanity check
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(data.email).trim())) {
      return jsonResponse({ success: false, error: "Invalid email format." }, 400);
    }
    
    // Initialize Google Drive structure & get Database Spreadsheet
    var driveResources = getOrCreateDriveResources();
    var sheet = driveResources.sheet;
    var transactionsFolder = driveResources.transactionsFolder;
    
    // Check for duplicate submission (same email or phone already registered)
    var isDuplicate = checkDuplicate(sheet, data.email, data.phoneNumber);
    if (isDuplicate) {
      return jsonResponse({
        success: false,
        error: "A registration with this email or phone number has already been submitted. Please contact the MILSMUN organizing team if you need to update your details."
      }, 409);
    }
    
    // Generate Unique Registration ID
    var regId = data.registrationId || generateRegistrationId();
    var submissionTimestamp = new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" }) + " (Cairo Time)";
    
    // Process and Upload Transaction Screenshot
    var receiptDriveUrl = "NO RECEIPT PROVIDED";
    if (data.receiptBase64 && data.receiptFileName) {
      receiptDriveUrl = saveReceiptFile(transactionsFolder, regId, data.fullName, data.receiptFileName, data.receiptBase64);
    } else {
      return jsonResponse({ success: false, error: "Mandatory payment screenshot is missing." }, 400);
    }
    
    // Prepare Spreadsheet Row Data exactly matching the 20 columns
    var rowData = [
      regId,                                                        // 1. Registration ID
      submissionTimestamp,                                          // 2. Submission Date and Time
      String(data.dateOfBirth || "").trim(),                        // 3. Date of Birth
      String(data.fullName || "").trim(),                           // 4. Full Name
      String(data.phoneNumber || "").trim(),                        // 5. Phone Number
      String(data.email || "").trim(),                              // 6. Email
      String(data.emergencyContact || "").trim(),                   // 7. Emergency Contact Name and Number
      String(data.schoolName || "").trim(),                         // 8. School Name
      String(data.gradeLevel || "").trim(),                         // 9. Grade Level
      String(data.allergies || "None").trim(),                      // 10. Allergies or Health Concerns
      data.hasPreviousMun ? "Yes" : "No",                           // 11. Previous MUN Experience
      data.hasPreviousMun ? String(data.munCount || "0").trim() : "N/A",            // 12. Number of Previous Conferences
      data.hasPreviousMun ? String(data.conferencesList || "").trim() : "N/A",      // 13. Previous Conference Names
      data.hasPreviousMun ? String(data.committeesList || "").trim() : "N/A",       // 14. Previous Committees
      data.hasPreviousMun ? String(data.positionsList || "").trim() : "N/A",        // 15. Previous Positions
      data.hasPreviousMun ? String(data.munExperienceDescription || "").trim() : "N/A", // 16. Previous Experience Description
      (data.ticketPrice ? data.ticketPrice + " " + (data.currency || "EGP") : "Configured Ticket Price"), // 17. Registration Fee
      String(data.paymentMethod || "InstaPay").trim(),              // 18. Payment Method
      receiptDriveUrl,                                              // 19. Transaction Screenshot Google Drive Link
      CONFIG.DEFAULT_STATUS                                         // 20. Registration Status
    ];
    
    // Append row to Google Sheet
    sheet.appendRow(rowData);
    
    // Optional: Send automated confirmation receipt email to delegate
    try {
      sendConfirmationEmail(data.email, data.fullName, regId, data.ticketPrice, receiptDriveUrl);
    } catch (emailErr) {
      Logger.log("Email notification error (non-fatal): " + emailErr.message);
    }
    
    // Return Success
    return jsonResponse({
      success: true,
      registrationId: regId,
      submissionDate: submissionTimestamp,
      status: CONFIG.DEFAULT_STATUS,
      receiptDriveUrl: receiptDriveUrl,
      message: "Registration successfully recorded in MILSMUN Database."
    });
    
  } catch (err) {
    Logger.log("Error in doPost: " + err.toString());
    return jsonResponse({
      success: false,
      error: "Internal Server Error in Google Apps Script: " + err.toString()
    }, 500);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Locate or automatically generate the Google Drive folders and Google Sheet
 */
function getOrCreateDriveResources() {
  var parentFolder;
  var parentFolders = DriveApp.getFoldersByName(CONFIG.PARENT_FOLDER_NAME);
  if (parentFolders.hasNext()) {
    parentFolder = parentFolders.next();
  } else {
    parentFolder = DriveApp.createFolder(CONFIG.PARENT_FOLDER_NAME);
  }
  
  // Locate or create PAYMENT TRANSACTIONS subfolder
  var transactionsFolder;
  var subFolders = parentFolder.getFoldersByName(CONFIG.TRANSACTIONS_FOLDER_NAME);
  if (subFolders.hasNext()) {
    transactionsFolder = subFolders.next();
  } else {
    transactionsFolder = parentFolder.createFolder(CONFIG.TRANSACTIONS_FOLDER_NAME);
  }
  
  // Locate or create Spreadsheet
  var spreadsheet;
  var files = parentFolder.getFilesByName(CONFIG.SPREADSHEET_NAME);
  if (files.hasNext()) {
    var file = files.next();
    spreadsheet = SpreadsheetApp.open(file);
  } else {
    spreadsheet = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
    // Move spreadsheet file inside parent folder
    var sheetFile = DriveApp.getFileById(spreadsheet.getId());
    sheetFile.moveTo(parentFolder);
  }
  
  var sheet = spreadsheet.getActiveSheet();
  
  // Initialize Header row if sheet is brand new
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    
    // Format Header Row
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground("#123c69"); // MILSMUN Diplomatic Navy
    headerRange.setFontColor("#ffffff");
    headerRange.setFontWeight("bold");
    headerRange.setFontFamily("Arial");
    headerRange.setFontSize(10);
    headerRange.setHorizontalAlignment("center");
    headerRange.setVerticalAlignment("middle");
    sheet.setRowHeight(1, 38);
    sheet.setFrozenRows(1);
    
    // Auto-fit column widths
    for (var col = 1; col <= HEADERS.length; col++) {
      sheet.setColumnWidth(col, 180);
    }
  }
  
  return {
    parentFolder: parentFolder,
    transactionsFolder: transactionsFolder,
    spreadsheet: spreadsheet,
    sheet: sheet
  };
}

/**
 * Upload receipt screenshot to Google Drive
 */
function saveReceiptFile(folder, regId, delegateName, fileName, base64Data) {
  // Strip data URL scheme if present (e.g., "data:image/jpeg;base64,...")
  var cleanBase64 = base64Data;
  var mimeType = "image/jpeg";
  
  if (base64Data.indexOf(",") > -1) {
    var parts = base64Data.split(",");
    var meta = parts[0];
    cleanBase64 = parts[1];
    var match = meta.match(/data:([^;]+);/);
    if (match) {
      mimeType = match[1];
    }
  }
  
  var decodedBytes = Utilities.base64Decode(cleanBase64);
  
  // Clean safe file name: e.g. MILSMUN-2027-104928_FullName_receipt.jpg
  var extension = fileName.indexOf(".") > -1 ? fileName.split(".").pop() : "jpg";
  var safeName = regId + "_" + delegateName.replace(/[^a-zA-Z0-9]/g, "_") + "_receipt." + extension;
  
  var blob = Utilities.newBlob(decodedBytes, mimeType, safeName);
  var file = folder.createFile(blob);
  
  // Set sharing to anyone with link viewable for easy committee verification
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (permErr) {
    Logger.log("Could not set public view permission on receipt: " + permErr.message);
  }
  
  return file.getUrl();
}

/**
 * Check if the email or phone number is already registered in the sheet
 */
function checkDuplicate(sheet, email, phone) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  
  var cleanEmail = String(email).toLowerCase().trim();
  var cleanPhone = String(phone).replace(/[^0-9]/g, "");
  
  // Column 5 is Phone, Column 6 is Email
  var dataRange = sheet.getRange(2, 5, lastRow - 1, 2).getValues();
  for (var i = 0; i < dataRange.length; i++) {
    var existingPhone = String(dataRange[i][0]).replace(/[^0-9]/g, "");
    var existingEmail = String(dataRange[i][1]).toLowerCase().trim();
    
    if (existingEmail === cleanEmail && cleanEmail !== "") {
      return true;
    }
    if (existingPhone.length >= 8 && cleanPhone.length >= 8 && existingPhone === cleanPhone) {
      return true;
    }
  }
  return false;
}

/**
 * Generate unique MILSMUN Registration ID
 */
function generateRegistrationId() {
  var rand = Math.floor(100000 + Math.random() * 900000);
  return "MILSMUN-2027-" + rand;
}

/**
 * Send automated confirmation email to delegate
 */
function sendConfirmationEmail(email, name, regId, price, receiptUrl) {
  var subject = "MILSMUN 2026–2027 Registration Received — " + regId;
  var body = "Dear " + name + ",\n\n"
    + "Thank you for registering for MILSMUN 2026–2027 (4–6 February 2027)!\n\n"
    + "Your registration details and payment screenshot have been successfully received and recorded in our official database.\n\n"
    + "--- REGISTRATION SUMMARY ---\n"
    + "Registration ID: " + regId + "\n"
    + "Conference Dates: 4–6 February 2027\n"
    + "Payment Status: PENDING PAYMENT VERIFICATION\n"
    + "Payment Proof Link: " + receiptUrl + "\n\n"
    + "Please note: Your payment proof is currently under review by the MILSMUN Organizing Committee. We will verify your transaction shortly.\n\n"
    + "Please retain your Registration ID for all future conference inquiries.\n\n"
    + "Best regards,\n"
    + "MILSMUN 2026–2027 Secretariat & Organizing Committee";
    
  MailApp.sendEmail(email, subject, body);
}

/**
 * Helper to return formatted JSON Output with CORS
 */
function jsonResponse(data, statusCode) {
  var output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}
