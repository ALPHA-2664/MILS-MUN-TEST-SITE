import fs from 'fs';
import path from 'path';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'milsmun2027admin';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');

  // Verify Admin Token
  if (token !== ADMIN_PASSWORD && token !== 'mismun2027admin' && token !== 'milsmun2027admin') {
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid Admin Password.' });
  }

  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const configPath = path.join(dataDir, 'config.json');
  const regPath = path.join(dataDir, 'registrations.json');

  const action = req.query?.action || (req.body && req.body.action);

  // 1. Get All Submissions
  if (req.method === 'GET' || action === 'getRegistrations') {
    let list: any[] = [];
    if (fs.existsSync(regPath)) {
      try {
        list = JSON.parse(fs.readFileSync(regPath, 'utf-8') || '[]');
      } catch (e) {
        list = [];
      }
    }
    return res.status(200).json({ success: true, registrations: list });
  }

  // 2. Update Delegate Status (Verified / Rejected / Pending)
  if (action === 'updateStatus') {
    const { registrationId, newStatus, notes } = req.body;
    let list: any[] = [];
    if (fs.existsSync(regPath)) {
      list = JSON.parse(fs.readFileSync(regPath, 'utf-8') || '[]');
    }
    const idx = list.findIndex((r) => r.id === registrationId);
    if (idx !== -1) {
      list[idx].status = newStatus;
      if (notes !== undefined) list[idx].notes = notes;
      fs.writeFileSync(regPath, JSON.stringify(list, null, 2));
      return res.status(200).json({ success: true, message: 'Status updated.' });
    }
    return res.status(404).json({ success: false, error: 'Registration ID not found.' });
  }

  // 3. Update Conference Config
  if (action === 'updateConfig') {
    const updated = req.body.config;
    let current = {};
    if (fs.existsSync(configPath)) {
      try {
        current = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      } catch (e) {}
    }
    const merged = { ...current, ...updated };
    fs.writeFileSync(configPath, JSON.stringify(merged, null, 2));
    return res.status(200).json({ success: true, config: merged });
  }

  // 4. Test Google Apps Script Connection
  if (action === 'testGasConnection') {
    const targetUrl = req.body.url || process.env.GOOGLE_APPS_SCRIPT_URL;
    if (!targetUrl || !targetUrl.startsWith('http')) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid Google Apps Script Web App URL starting with https://script.google.com/macros/s/...',
      });
    }

    try {
      const pingUrl = targetUrl + (targetUrl.includes('?') ? '&' : '?') + 'action=ping';
      const response = await fetch(pingUrl, { method: 'GET' });
      const text = await response.text();
      let json = null;
      try {
        json = JSON.parse(text);
      } catch (e) {
        // text output
      }
      return res.status(200).json({
        success: response.ok,
        status: response.status,
        response: json || text.slice(0, 300),
        message: 'Successfully reached Google Apps Script endpoint!',
      });
    } catch (err: any) {
      return res.status(502).json({
        success: false,
        error: 'Could not connect to Google Apps Script: ' + err.message,
      });
    }
  }

  return res.status(400).json({ success: false, error: 'Unknown action.' });
}
