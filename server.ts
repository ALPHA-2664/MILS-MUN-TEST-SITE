import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import registerHandler from './api/register.ts';
import configHandler from './api/config.ts';
import adminHandler from './api/admin.ts';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

async function bootstrap() {
  const app = express();

  // Increase payload limit to 10MB for base64 receipts
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // API Routes
  app.all('/api/register', (req, res) => registerHandler(req, res));
  app.all('/api/config', (req, res) => configHandler(req, res));
  app.all('/api/admin', (req, res) => adminHandler(req, res));

  // Also support status lookup route
  app.get('/api/status/:id', (req, res) => {
    try {
      const regId = req.params.id;
      const regPath = path.resolve(process.cwd(), 'data', 'registrations.json');
      if (fs.existsSync(regPath)) {
        const list = JSON.parse(fs.readFileSync(regPath, 'utf-8') || '[]');
        const match = list.find((r: any) => r.id === regId || r.registrationId === regId);
        if (match) {
          return res.json({
            found: true,
            registrationId: match.id || match.registrationId,
            fullName: match.fullName,
            submissionDate: match.submissionDate,
            status: match.status || 'PENDING PAYMENT VERIFICATION',
            ticketPrice: match.ticketPrice,
          });
        }
      }
      return res.json({ found: false, message: 'Registration ID not found in database.' });
    } catch (e: any) {
      return res.status(500).json({ error: e.message });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n======================================================`);
    console.log(`🏛️  MILSMUN 2026–2027 Registration Portal Server running`);
    console.log(`📍  Port: ${PORT}`);
    console.log(`🌐  Local: http://localhost:${PORT}`);
    console.log(`======================================================\n`);
  });
}

bootstrap().catch((err) => {
  console.error('Fatal server startup failure:', err);
  process.exit(1);
});
