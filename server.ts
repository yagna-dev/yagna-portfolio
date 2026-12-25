import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { validateContactForm, sanitizeContactPayload } from './src/utils/contactValidation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Lightweight server-side storage for contact submissions (no external secrets required).
const DATA_DIR = path.resolve(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'contact-messages.json');

interface StoredMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

function readStoredMessages(): StoredMessage[] {
  try {
    if (!fs.existsSync(MESSAGES_FILE)) return [];
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMessage(entry: StoredMessage): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const existing = readStoredMessages();
  existing.unshift(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({
        success: false,
        error: 'Invalid request body.',
      });
      return;
    }

    const sanitized = sanitizeContactPayload({
      name: typeof body.name === 'string' ? body.name : '',
      email: typeof body.email === 'string' ? body.email : '',
      subject: typeof body.subject === 'string' ? body.subject : '',
      message: typeof body.message === 'string' ? body.message : '',
    });

    const validation = validateContactForm(sanitized);
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        error: 'Please correct the highlighted fields and try again.',
        errors: validation.errors,
      });
      return;
    }

    try {
      const record: StoredMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        ...sanitized,
        receivedAt: new Date().toISOString(),
      };
      saveMessage(record);

      res.status(200).json({
        success: true,
        id: record.id,
        receivedAt: record.receivedAt,
        message: 'Thank you for reaching out. Your message has been received.',
      });
    } catch {
      res.status(500).json({
        success: false,
        error: 'Unable to save your message right now. Please email directly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
