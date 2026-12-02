import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPage } from '../src/data/pages.js';
import { createAdminAuth } from './admin-auth.js';
import { createInquiryStore, exportInquiries, normalizeInquiry } from './inquiries.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = express();
const port = process.env.PORT ?? 5000;
const distPath = path.join(root, 'dist');
const inquiryFile = path.resolve(process.env.AQUAHEVAN_INQUIRIES_FILE || path.join(root, 'data/inquiries.json'));
const publicDirectories = [distPath, path.join(root, 'public')];
if (publicDirectories.some((directory) => inquiryFile === directory || inquiryFile.startsWith(directory + path.sep))) {
  throw new Error('Inquiry storage must be outside the public asset directories.');
}
const store = createInquiryStore(inquiryFile);
const admin = createAdminAuth({
  passwordHash: process.env.AQUAHEVAN_ADMIN_PASSWORD_SHA256,
  secureCookies: process.env.NODE_ENV === 'production',
});

app.disable('x-powered-by');
app.disable('query parser');
const trustedProxies = process.env.AQUAHEVAN_TRUST_PROXY;
if (trustedProxies) app.set('trust proxy', trustedProxies);
app.use('/api', (req, res, next) => {
  res.set({
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  next();
});
const json = express.json({ limit: '16kb', inflate: false });

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    company: 'Aquahevan Enterprise',
    location: 'Jamnagar, Gujarat',
    brands: ['MASTERPIECE', 'Aquahevan'],
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/inquiries', json, (req, res) => {
  if (!req.is('application/json')) {
    return res.status(415).json({ success: false, error: 'Send inquiry data as JSON.' });
  }
  const inquiry = normalizeInquiry(req.body);
  if (!inquiry) {
    return res.status(400).json({ success: false, error: 'Enter a valid name and phone number and check the field lengths.' });
  }
  const records = store.read();
  store.write([inquiry, ...records]);
  return res.status(201).json({ success: true });
});

app.post('/api/admin/login', admin.requireAdminRequest, json, admin.login);
app.get('/api/admin/session', admin.requireAdmin, (req, res) => res.json({ success: true }));
app.post('/api/admin/logout', admin.requireAdminRequest, admin.logout);

app.get('/api/inquiries', admin.requireAdmin, (req, res) => {
  const inquiries = store.read();
  res.json({ success: true, count: inquiries.length, inquiries });
});

app.delete('/api/inquiries/:id', admin.requireAdmin, admin.requireAdminRequest, (req, res) => {
  const inquiries = store.read();
  const remaining = inquiries.filter(({ id }) => id !== req.params.id);
  if (remaining.length === inquiries.length) {
    return res.status(404).json({ success: false, error: 'Inquiry not found.' });
  }
  store.write(remaining);
  return res.json({ success: true });
});

app.get('/api/export-inquiries', admin.requireAdmin, (req, res) => {
  res.attachment(`Aquahevan_Inquiries_${Date.now()}.csv`);
  res.send(exportInquiries(store.read()));
});

app.get('/api/test-error', admin.requireAdmin, (req, res) => {
  res.status(500).json({
    success: false,
    error: 'Simulated 500 Internal Server Error',
    message: 'This is a test of the Aquahevan error page.',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', (req, res) => res.status(404).json({ success: false, error: 'API endpoint not found.' }));

// Serve static frontend in production build
if (fs.existsSync(distPath)) {
  app.get('/404.html', (req, res) => res.status(404).sendFile(path.join(distPath, '404.html')));
  app.get('*', (req, res, next) => {
    const requestPath = req.path;
    const cleanPath = requestPath === '/index.html' ? '/' : requestPath.replace(/\.html$/, '');
    const page = getPage(cleanPath);
    if (page.noindex) return next();

    if (requestPath !== page.path) {
      const query = req.originalUrl.slice(requestPath.length);
      return res.redirect(308, page.path + query);
    }
    const file = page.path === '/' ? 'index.html' : page.path.slice(1) + '.html';
    return res.sendFile(path.join(distPath, file));
  });
  app.use(express.static(distPath, { index: false, redirect: false }));
  app.get('*', (req, res) => {
    res.status(404).sendFile(path.join(distPath, '404.html'));
  });
}

app.use((error, req, res, next) => {
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ success: false, error: 'Request is too large.' });
  }
  if (error.status === 415) {
    return res.status(415).json({ success: false, error: 'Unsupported request encoding.' });
  }
  if (error.status === 400 && error.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Invalid JSON.' });
  }
  console.error('Aquahevan request failed:', error.code || error.name);
  return res.status(500).json({ success: false, error: 'Internal server error.' });
});

const server = app.listen(port, () => {
  console.log(`Aquahevan Enterprise server listening on port ${server.address().port}`);
});
