import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

// Vercel Serverless Function & Express compatible handler
export default async function handler(req: any, res: any) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    const {
      fullName,
      email,
      phoneNumber,
      dateOfBirth,
      emergencyContact,
      schoolName,
      gradeLevel,
      allergies,
      hasPreviousMun,
      munCount,
      conferencesList,
      committeesList,
      positionsList,
      munExperienceDescription,
      ticketPrice,
      paymentMethod,
      receiptBase64,
      receiptFileName,
      receiptFileSize,
      confirmedAccuracy,
    } = body;

    // 1. Mandatory Fields Validation
    if (!fullName || !email || !phoneNumber || !dateOfBirth || !emergencyContact || !schoolName || !gradeLevel) {
      return res.status(400).json({
        success: false,
        error: 'Please fill in all mandatory delegate information fields.',
      });
    }

    if (!confirmedAccuracy) {
      return res.status(400).json({
        success: false,
        error: 'You must confirm the accuracy of your provided information and payment proof.',
      });
    }

    // 2. Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.',
      });
    }

    // 3. Receipt File Validation (3 MB Limit)
    if (!receiptBase64 || !receiptFileName) {
      return res.status(400).json({
        success: false,
        error: 'InstaPay transaction screenshot is required as proof of payment.',
      });
    }

    const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3 MB
    if (receiptFileSize && receiptFileSize > MAX_FILE_SIZE) {
      return res.status(400).json({
        success: false,
        error: `Receipt file exceeds the 3 MB limit (size: ${(receiptFileSize / (1024 * 1024)).toFixed(2)} MB). Please compress or crop the screenshot.`,
      });
    }

    // Generate unique registration ID
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const registrationId = `MILSMUN-2027-${randomSuffix}`;
    const submissionDate = new Date().toISOString();

    // 4. Forward to Google Apps Script Web App
    const gasUrl = process.env.GOOGLE_APPS_SCRIPT_URL || body.customGasUrl;
    const backendSecret = process.env.BACKEND_SECRET || 'milsmun-secure-key-2027';

    if (gasUrl && gasUrl.trim().startsWith('http')) {
      try {
        const gasPayload = {
          ...body,
          registrationId,
          secret: backendSecret,
        };

        const gasResponse = await fetch(gasUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(gasPayload),
        });

        const gasResult = await gasResponse.json();

        if (gasResult && gasResult.success) {
          // Store record in local backup cache
          recordSubmissionLocally({
            ...body,
            id: registrationId,
            submissionDate,
            receiptDriveLink: gasResult.receiptDriveUrl || 'Uploaded to Google Drive',
            status: 'PENDING PAYMENT VERIFICATION',
          });

          return res.status(200).json({
            success: true,
            registrationId,
            submissionDate,
            status: 'PENDING PAYMENT VERIFICATION',
            driveFileUrl: gasResult.receiptDriveUrl,
            message: 'Registration successfully synchronized with Google Drive & Google Sheets!',
          });
        } else {
          return res.status(400).json({
            success: false,
            error: gasResult.error || 'Google Apps Script reported an issue saving the registration.',
          });
        }
      } catch (gasErr: any) {
        console.error('Error forwarding to Google Apps Script:', gasErr);
        // If Google Apps Script fails, return clear error but allow fallback recording
        return res.status(502).json({
          success: false,
          error: `Could not connect to Google Apps Script Web App (${gasErr.message}). Please verify the URL and deployment permissions.`,
        });
      }
    }

    // 5. Fallback Mode (When GOOGLE_APPS_SCRIPT_URL is not yet configured)
    // This allows testing the application end-to-end immediately while guiding the admin to connect Google Apps Script
    recordSubmissionLocally({
      ...body,
      id: registrationId,
      submissionDate,
      receiptDriveLink: 'Pending Google Apps Script connection (stored in MILSMUN portal)',
      status: 'PENDING PAYMENT VERIFICATION',
    });

    return res.status(200).json({
      success: true,
      registrationId,
      submissionDate,
      status: 'PENDING PAYMENT VERIFICATION',
      isLocalTestMode: true,
      message: 'Registration received! To enable automated Google Drive & Sheets synchronization, add your GOOGLE_APPS_SCRIPT_URL in the Admin Portal or Vercel Environment Variables.',
    });
  } catch (err: any) {
    console.error('Registration handler error:', err);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing registration: ' + err.message,
    });
  }
}

// Local persistence helper for development and backups
function recordSubmissionLocally(record: any) {
  try {
    const dataDir = path.resolve(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, 'registrations.json');
    let list: any[] = [];
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      list = JSON.parse(content || '[]');
    }
    // Check duplicate email
    const exists = list.some((r) => r.email?.toLowerCase() === record.email?.toLowerCase());
    if (!exists) {
      list.unshift(record);
      fs.writeFileSync(filePath, JSON.stringify(list, null, 2));
    }
  } catch (e) {
    console.warn('Could not record submission locally:', e);
  }
}
