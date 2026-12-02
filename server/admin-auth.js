import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const cookieName = 'aquahevan_admin';
const sessionLifetime = 30 * 60 * 1000;
const loginWindow = 15 * 60 * 1000;
const loginLimit = 10;
const tokenPattern = /^[a-f0-9]{64}$/;
const digest = (value) => createHash('sha256').update(value).digest();

export function createAdminAuth({ passwordHash, secureCookies }) {
  const expectedDigest = tokenPattern.test(passwordHash || '') ? Buffer.from(passwordHash, 'hex') : null;
  const sessions = new Map();
  const failuresByAddress = new Map();
  const cookie = { httpOnly: true, secure: secureCookies, sameSite: 'strict', path: '/api' };

  function readSession(req) {
    const token = (req.get('cookie') || '').split(';').map((part) => part.trim())
      .find((part) => part.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
    if (!tokenPattern.test(token || '')) return null;
    const key = digest(token).toString('hex');
    const expiry = sessions.get(key);
    if (!expiry) return null;
    if (expiry <= Date.now()) {
      sessions.delete(key);
      return null;
    }
    return key;
  }

  function requireAdmin(req, res, next) {
    if (!readSession(req)) return res.status(401).json({ success: false, error: 'Admin sign-in required.' });
    next();
  }

  // A browser cannot send this header across origins without a successful CORS preflight.
  function requireAdminRequest(req, res, next) {
    if (req.get('X-Aquahevan-Admin') !== '1' || req.get('Sec-Fetch-Site') === 'cross-site') {
      return res.status(403).json({ success: false, error: 'Request denied.' });
    }
    next();
  }

  function login(req, res) {
    if (!expectedDigest) return res.status(503).json({ success: false, error: 'Admin sign-in is unavailable.' });

    const now = Date.now();
    const address = req.ip;
    let failures = failuresByAddress.get(address);
    if (failures?.retryAt <= now) {
      failuresByAddress.delete(address);
      failures = undefined;
    }
    if (failures?.count >= loginLimit) {
      res.set('Retry-After', String(Math.ceil((failures.retryAt - now) / 1000)));
      return res.status(429).json({ success: false, error: 'Too many sign-in attempts. Try again later.' });
    }

    const password = req.body?.password;
    if (typeof password !== 'string' || !tokenPattern.test(password) || !timingSafeEqual(digest(password), expectedDigest)) {
      if (failures) {
        failures.count += 1;
      } else {
        for (const [key, entry] of failuresByAddress) {
          if (entry.retryAt <= now) failuresByAddress.delete(key);
          else break; // Buckets expire in insertion order.
        }
        if (failuresByAddress.size < 4096) {
          failuresByAddress.set(address, { count: 1, retryAt: now + loginWindow });
        }
      }
      return res.status(401).json({ success: false, error: 'Invalid admin passphrase.' });
    }

    // This is a single-owner portal. A fresh sign-in replaces the previous session.
    failuresByAddress.delete(address);
    sessions.clear();
    const token = randomBytes(32).toString('hex');
    sessions.set(digest(token).toString('hex'), now + sessionLifetime);
    res.cookie(cookieName, token, { ...cookie, maxAge: sessionLifetime });
    res.json({ success: true });
  }

  function logout(req, res) {
    const key = readSession(req);
    if (key) sessions.delete(key);
    res.clearCookie(cookieName, cookie);
    res.status(204).end();
  }

  return { login, logout, requireAdmin, requireAdminRequest };
}
