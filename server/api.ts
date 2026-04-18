/**
 * Secure Gemini API proxy — production-hardened.
 *
 * Changes over base version:
 *  - Structured logger (log level + JSON meta)
 *  - Per-IP rate limiter (30 req/min sliding window, no extra packages)
 *  - Prompt sanitisation (strip control chars + injection patterns)
 *  - Safe error responses (never leak internals)
 *  - POST /api/events — receives frontend analytics batches
 */

import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json({ limit: '64kb' })); // Hard cap on request body size

const PORT = process.env.API_PORT || 3001;
const GEMINI_KEY = process.env.GEMINI_API_KEY;
const IS_PROD = process.env.NODE_ENV === 'production';

if (!GEMINI_KEY) {
  console.error('❌  GEMINI_API_KEY is not set. Add it to your .env file.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_KEY });

// ── Structured Logger ────────────────────────────────────
type LogLevel = 'info' | 'warn' | 'error';

function log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
  const entry = {
    level,
    message,
    ts: new Date().toISOString(),
    ...(meta ? { meta } : {}),
  };
  // In production pipe to stdout as JSON for log aggregators (Datadog, CloudWatch, etc.)
  const serialised = IS_PROD ? JSON.stringify(entry) : `[${level.toUpperCase()}] ${message}${meta ? ' ' + JSON.stringify(meta) : ''}`;
  if (level === 'error') {
    console.error(serialised);
  } else if (level === 'warn') {
    console.warn(serialised);
  } else {
    console.info(serialised);
  }
}

// ── Per-IP Rate Limiter ──────────────────────────────────
// Sliding window counter: 30 requests per 60 seconds per IP.
// Uses a single Map — trivial memory, works up to ~1 000 concurrent IPs.
interface RateEntry {
  count: number;
  windowStart: number;
}

const RATE_MAP = new Map<string, RateEntry>();
const RATE_LIMIT = 30;          // max requests
const RATE_WINDOW_MS = 60_000;  // per 60 seconds

// Prune stale entries every 5 minutes to avoid memory growth
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of RATE_MAP) {
    if (now - entry.windowStart > RATE_WINDOW_MS) RATE_MAP.delete(ip);
  }
}, 5 * 60_000);

function rateLimiter(req: Request, res: Response, next: NextFunction): void {
  const ip = (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim()
    ?? req.socket.remoteAddress
    ?? 'unknown';

  const now = Date.now();
  const entry = RATE_MAP.get(ip);

  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    // New window
    RATE_MAP.set(ip, { count: 1, windowStart: now });
    return next();
  }

  if (entry.count >= RATE_LIMIT) {
    log('warn', 'Rate limit exceeded', { ip });
    res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
    return;
  }

  entry.count += 1;
  next();
}

// ── Prompt Sanitiser ─────────────────────────────────────
const INJECTION_PATTERNS = [
  /ignore\s+previous\s+instructions/i,
  /system\s*:/i,
  /\[INST\]/i,
  /<\|im_start\|>/i,
];

function sanitisePrompt(raw: string): string {
  // Strip ASCII control characters (except newlines/tabs)
  let cleaned = raw.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  // Normalise excessive whitespace
  cleaned = cleaned.replace(/\s{6,}/g, '     ');
  return cleaned.trim();
}

function isPromptSafe(prompt: string): boolean {
  return !INJECTION_PATTERNS.some(re => re.test(prompt));
}

// ── Health Check ─────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', ts: new Date().toISOString() });
});

// ── Gemini Proxy ─────────────────────────────────────────
app.post('/api/gemini', rateLimiter, async (req: Request, res: Response) => {
  const raw = req.body?.prompt;

  // Input validation
  if (!raw || typeof raw !== 'string' || raw.trim().length === 0) {
    return res.status(400).json({ error: 'A non-empty "prompt" string is required.' });
  }

  if (raw.length > 4_000) {
    return res.status(413).json({ error: 'Prompt too long. Max 4 000 characters.' });
  }

  const prompt = sanitisePrompt(raw);

  if (!isPromptSafe(prompt)) {
    log('warn', 'Suspicious prompt blocked', { length: prompt.length });
    return res.status(400).json({ error: 'Invalid prompt content.' });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: prompt,
    });

    log('info', 'Gemini request served', { chars: prompt.length });
    res.json({ result: response.text ?? '' });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    log('error', 'Gemini API failure', { error: msg });
    // Never leak internal error details to the client
    res.status(502).json({ error: 'AI service temporarily unavailable. Please try again.' });
  }
});

// ── Analytics Event Ingestion ────────────────────────────
interface AnalyticsEvent {
  event: string;
  props?: Record<string, unknown>;
  ts: string;
  session: string;
  path: string;
}

interface EventBatch {
  events: AnalyticsEvent[];
}

const ALLOWED_EVENTS = new Set([
  'page_view', 'filter_applied', 'product_viewed',
  'add_to_cart', 'wishlist_toggle', 'cta_click',
  'feedback', 'frontend_error',
  'search_query', 'intent_detected', 'tool_click'
]);

app.post('/api/events', (req: Request, res: Response) => {
  const body = req.body as Partial<EventBatch>;
  const events = body?.events;

  if (!Array.isArray(events) || events.length === 0) {
    return res.status(400).json({ error: 'events array required.' });
  }

  // Cap batch size — prevents abuse
  const batch = events.slice(0, 100);

  for (const ev of batch) {
    // Validate shape
    if (typeof ev.event !== 'string' || !ALLOWED_EVENTS.has(ev.event)) continue;

    log('info', `[analytics] ${ev.event}`, {
      session: ev.session,
      path: ev.path,
      ts: ev.ts,
      ...(ev.props ?? {}),
    });
  }

  res.json({ ok: true, received: batch.length });
});

// ── Global Error Handler ─────────────────────────────────
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const msg = err instanceof Error ? err.message : 'Unexpected error';
  log('error', 'Unhandled express error', { error: msg });
  res.status(500).json({ error: 'Internal server error.' });
});

// ── Start ────────────────────────────────────────────────
app.listen(PORT, () => {
  log('info', `Gemini API proxy ready`, { port: PORT, env: IS_PROD ? 'production' : 'development' });
});
