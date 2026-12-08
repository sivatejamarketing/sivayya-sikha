import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

interface EnquiryRecord {
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const enquiries: EnquiryRecord[] = [];
const MAX_ENQUIRIES = 500;

// Simple sliding-window rate limiter per IP for /api/contact
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 15;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((t) => now - t < rateLimitWindowMs);
  if (timestamps.length >= rateLimitMax) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function validateContactPayload(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: Omit<EnquiryRecord, 'referenceId' | 'receivedAt'>;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, errors: { form: 'Invalid request payload.' } };
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const phone = typeof record.phone === 'string' ? record.phone.trim() : '';
  const subject = typeof record.subject === 'string' ? record.subject.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Please enter your full name (2 to 120 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email) || email.length > 160) {
    errors.email = 'Please provide a valid email address.';
  }

  if (phone.length > 0) {
    const phonePattern = /^[0-9+\-()\s]{6,25}$/;
    if (!phonePattern.test(phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
  } else {
    errors.phone = 'Please provide a contact phone number.';
  }

  if (subject.length < 2 || subject.length > 160) {
    errors.subject = 'Please enter a subject (2 to 160 characters).';
  }

  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Please share your enquiry details (10 to 2000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { name, email, phone, subject, message },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', studio: 'ALA' });
  });

  app.post('/api/contact', (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes or reach us via WhatsApp.',
      });
      return;
    }

    const result = validateContactPayload(req.body);
    if (!result.valid || !result.data) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: result.errors,
      });
      return;
    }

    const referenceId = `ALA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const saved: EnquiryRecord = {
      referenceId,
      ...result.data,
      receivedAt,
    };

    enquiries.unshift(saved);
    if (enquiries.length > MAX_ENQUIRIES) {
      enquiries.pop();
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      message: 'Your enquiry has been received by the ALA studio.',
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.get('/{*splat}', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ALA Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
