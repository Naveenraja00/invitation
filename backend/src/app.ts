import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

import apiRoutes from './routes';
import authRoutes from './routes/auth';
import posts from './routes/posts';
import media from './routes/media';
import settings from './routes/settings';
import db from './db';

const app = express();

app.use(helmet());

// CORS: echo origin and allow credentials for local dev and flexible origins
app.use((req, res, next) => {
  const origin = (req.headers.origin as string) || '';
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, x-access-key');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => res.json({ data: { ok: true, time: Date.now() }, error: null }));

// v2 config endpoint used by frontend guest boot
app.get('/api/v2/config', async (req, res) => {
  try {
    const out = await db.getSettings();
    if (process.env.DEFAULT_INVITATION) {
      try { out['invitation'] = JSON.parse(process.env.DEFAULT_INVITATION); } catch { out['invitation'] = process.env.DEFAULT_INVITATION; }
    }
    return res.json({ data: out, error: null });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('failed to get v2 config', err);
    return res.status(500).json({ data: null, error: ['internal'] });
  }
});

// Session endpoint (for guest access token - used by frontend)
app.post('/api/session', (req, res) => {
  try {
    const { email, password } = req.body;
    // Simple validation: allow demo access with any non-empty credentials
    if (!email || !password) {
      return res.status(400).json({ data: null, error: ['email and password required'] });
    }
    // Return a simple access token (not JWT, just a key)
    const token = 'guest-token-' + Math.random().toString(36).substr(2, 9);
    return res.json({ data: { token }, error: null });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('session post error', err);
    return res.status(500).json({ data: null, error: ['Internal server error'] });
  }
});

// comment endpoint (mock for now - returns success)
app.post('/api/comment', (req, res) => {
  try {
    const { id, name, presence, comment, gif_id } = req.body;
    // Mock response matching frontend expectations
    return res.status(201).json({ data: { status: true }, error: null });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('comment post error', err);
    return res.status(500).json({ data: null, error: ['Internal server error'] });
  }
});

// comment GET endpoints (mock for now)
app.get('/api/comment', (req, res) => {
  return res.json({ data: { count: 0, lists: [] }, error: null });
});

app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes as any);
app.use('/api/posts', posts as any);
app.use('/api/media', media as any);
app.use('/api/settings', settings as any);

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${PORT}`);
});

export default app;
