import fs from 'fs';
import path from 'path';

const DEFAULT_CONFIG = {
  conferenceName: 'MILSMUN 2026–2027',
  conferenceDates: '4–6 February 2027',
  conferenceDatesArray: ['4 February 2027', '5 February 2027', '6 February 2027'],
  ticketPrice: 1200, // Placeholder price in EGP
  currency: 'EGP',
  isPricePlaceholder: true,
  instaPayAccount: 'milsmun2027@instapay',
  instaPayHolderName: 'MILSMUN Organizing Committee',
  instaPayInstructions: 'Open InstaPay, transfer the registration fee to the official account, take a screenshot of the successful transaction receipt, and upload it in Step 4.',
  isRegistrationOpen: true,
  googleAppsScriptUrl: process.env.GOOGLE_APPS_SCRIPT_URL || '',
  backendSecret: process.env.BACKEND_SECRET || 'milsmun-secure-key-2027',
  driveFolderId: '',
  spreadsheetId: '',
};

export default function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const configPath = path.resolve(process.cwd(), 'data', 'config.json');

  if (req.method === 'GET') {
    try {
      if (fs.existsSync(configPath)) {
        const saved = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        // Don't leak secret in public config response
        const safeConfig = {
          ...DEFAULT_CONFIG,
          ...saved,
          googleAppsScriptUrl: process.env.GOOGLE_APPS_SCRIPT_URL || saved.googleAppsScriptUrl || '',
          hasGasConnected: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL || saved.googleAppsScriptUrl),
        };
        delete (safeConfig as any).backendSecret;
        return res.status(200).json(safeConfig);
      }
    } catch (e) {
      // ignore
    }

    const safeDefault = {
      ...DEFAULT_CONFIG,
      hasGasConnected: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
    };
    delete (safeDefault as any).backendSecret;
    return res.status(200).json(safeDefault);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
