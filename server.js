import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '64kb' }));

// Static assets
app.use(express.static(path.join(__dirname, 'public')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/src/assets/images', express.static(path.join(__dirname, 'src', 'assets', 'images')));

app.get('/dafyra-logo.png', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dafyra-logo.png'));
});

app.get('/styles.css', (_req, res) => {
  res.sendFile(path.join(__dirname, 'styles.css'));
});

app.get('/script.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'script.js'));
});

// In-memory store for session inquiries
const inquiries = [];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/inquiries', (req, res) => {
  const { mode, name, email, organization, practice, message } = req.body ?? {};

  const cleanMode = mode === 'candidate' ? 'candidate' : 'employer';
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanOrg = typeof organization === 'string' ? organization.trim() : '';
  const cleanPractice = typeof practice === 'string' ? practice.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (cleanMessage.length < 10) {
    return res.status(400).json({ error: 'Please share a brief note about your inquiry (at least 10 characters).' });
  }

  const record = {
    id: `DAF-${String(inquiries.length + 101).padStart(4, '0')}`,
    mode: cleanMode,
    name: cleanName.slice(0, 120),
    email: cleanEmail.slice(0, 160),
    organization: cleanOrg.slice(0, 160),
    practice: cleanPractice.slice(0, 120) || 'General Inquiry',
    message: cleanMessage.slice(0, 2000),
    receivedAt: new Date().toISOString()
  };

  inquiries.push(record);

  return res.status(201).json({
    ok: true,
    referenceId: record.id,
    receivedAt: record.receivedAt,
    summary: {
      mode: record.mode,
      name: record.name,
      practice: record.practice
    }
  });
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
