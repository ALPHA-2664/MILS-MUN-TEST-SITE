# MILSMUN 2026–2027 Official Registration Portal

The official registration system for **MILSMUN (Model United Nations)**, scheduled for **4, 5, and 6 February 2027** in Cairo, Egypt.

This system is built with a production-grade full-stack architecture designed for seamless deployment on **Vercel** with a secure serverless proxy connecting to a **Google Apps Script** backend that automatically manages **Google Drive** folder storage and **Google Sheets** database records.

---

## 🏛️ Conference Information

- **Conference Name**: MILSMUN 2026–2027
- **Official Dates**: **4 February 2027, 5 February 2027, 6 February 2027**
- **Location**: Cairo, Egypt
- **Eligibility**: Grades 7 to 12 (Junior and Senior Divisions)

---

## 🏗️ Architecture & Security Model

```
[ Delegate Browser ]
         │
         ▼ (HTTP POST /api/register)
[ Vercel Serverless Function ]
    • Validates all 4 steps server-side
    • Enforces 3 MB file upload limit (accounts for Base64 overhead)
    • Injects server-side BACKEND_SECRET
    • Keeps Google credentials invisible to the client
         │
         ▼ (Secure HTTPS Forward)
[ Google Apps Script Web App (Code.gs) ]
    • Executes under organizer Google account
    • Automatically provisions Drive folders & Sheet
    • Validates and records duplicate submissions
    • Saves payment screenshot to Drive
         │
    ┌────┴──────────────────────────┐
    ▼                               ▼
[ Google Drive ]            [ Google Sheets ]
"MILSMUN 2026–2027"         "MILSMUN Delegate Database"
└─ "PAYMENT TRANSACTIONS"   └─ 20 Standardized Columns
```

---

## 📋 Google Spreadsheet Schema (20 Columns)

Every submission automatically records exactly 20 columns:

1. **Registration ID** (e.g., `MILSMUN-2027-104928`)
2. **Submission Date and Time** (Cairo Time)
3. **Date of Birth** (`YYYY-MM-DD`)
4. **Full Name**
5. **Phone Number** (Egyptian `+20` and international formats)
6. **Email**
7. **Emergency Contact Name and Number**
8. **School Name**
9. **Grade Level** (Grade 7 – Grade 12)
10. **Allergies or Health Concerns**
11. **Previous MUN Experience** (`Yes` / `No`)
12. **Number of Previous Conferences**
13. **Previous Conference Names**
14. **Previous Committees**
15. **Previous Positions**
16. **Previous Experience Description**
17. **Registration Fee** (e.g., `1200 EGP`)
18. **Payment Method** (`InstaPay`)
19. **Transaction Screenshot Google Drive Link**
20. **Registration Status** (`PENDING PAYMENT VERIFICATION`)

---

## 🚀 Setup & Deployment Guide

### Phase 1: Deploy Google Apps Script (Backend)

1. Open [Google Drive](https://drive.google.com).
2. Click **+ New** > **More** > **Google Apps Script** (or visit [script.google.com](https://script.google.com)).
3. Name your project: `MILSMUN 2026-2027 Registration API`.
4. Open the `Code.gs` file in the script editor and replace all its contents with the code located in `/google-apps-script/Code.gs` in this repository.
5. Click **Deploy** (blue button in top right) > **New deployment**.
6. Click the gear icon next to "Select type" and choose **Web app**:
   - **Description**: `MILSMUN Production API`
   - **Execute as**: `Me (your Google email)`
   - **Who has access**: `Anyone` *(Crucial: allows Vercel serverless functions to forward submissions without OAuth login friction)*
7. Click **Deploy**, review Google's authorization permissions, and accept.
8. Copy the generated **Web app URL** (starts with `https://script.google.com/macros/s/.../exec`).

---

### Phase 2: Deploy to Vercel

1. Push this codebase to your **GitHub** repository.
2. Go to [Vercel Dashboard](https://vercel.com) and click **Add New...** > **Project**.
3. Import your GitHub repository.
4. In the **Environment Variables** section, configure:

| Variable Name | Description | Example Value |
|---|---|---|
| `GOOGLE_APPS_SCRIPT_URL` | The Web App URL copied from Phase 1 | `https://script.google.com/macros/s/AKfycb.../exec` |
| `BACKEND_SECRET` | Shared authorization secret | `milsmun-secure-key-2027` |
| `ADMIN_PASSWORD` | Password for the Organizer Admin Portal | `milsmun2027admin` |

5. Click **Deploy**. Vercel will build the Vite frontend and provision the `/api/register`, `/api/config`, and `/api/admin` serverless routes.

---

## 💳 Upload Limits & File Handling Architecture

- **Serverless API Limit**: Vercel Serverless Functions have an uncompressed body size limit of 4.5 MB. To safely account for Base64 encoding overhead (which expands raw binary data by ~33%), the application strictly enforces a **3 MB file limit** on both client and server.
- **Direct-to-Drive Architecture (For >3 MB files)**: If the organizing committee requires uncompressed high-resolution video receipts or large PDF attachments exceeding 3 MB, the system supports a pre-signed Google Apps Script direct upload flow via `google-apps-script/Code.gs` where the client uploads directly to Google Drive via an ephemeral Drive token, bypassing serverless proxy limits.

---

## 🛡️ Admin Dashboard

Access the organizer dashboard at any time by clicking **Admin** in the header or footer:
- **Default Password**: `milsmun2027admin` (can be customized via `ADMIN_PASSWORD` env var).
- **Submissions Tab**: Real-time delegate table, payment screenshot viewer, and status actions (`Verify` or `Reject`).
- **Configuration Tab**: Change Ticket Price (`TICKET_PRICE`), InstaPay Account details, conference dates, or toggle registration availability (Open/Closed).
- **Google Apps Script Tab**: 1-click **Test Connection** button to ping and verify Google Apps Script health.

---

## 🧪 Testing Checklist

- [x] **Step 1 Validation**: Date of birth required; future dates blocked; age validation (Grade 7+).
- [x] **Step 2 Validation**: Full name, Egyptian/international phone validation, email format, emergency contact, school, grade level, allergies/health.
- [x] **Step 3 Conditional Logic**: "Yes" reveals conference count, names, committees, positions, and experience description; "No" proceeds without them.
- [x] **Step 4 InstaPay Flow**: Configurable fee, 1-click InstaPay account copy, screenshot drag-and-drop, 3 MB size cap, terms confirmation checkbox.
- [x] **Duplicate Prevention**: Prevents double registration with identical email or phone numbers.
- [x] **Google Sheets 20 Columns**: Exact match with conference specifications.
- [x] **Google Drive Upload**: Secure storage in `PAYMENT TRANSACTIONS` folder.
- [x] **Status Lookup**: Real-time lookup with unique Registration ID (`MILSMUN-2027-XXXXXX`).
