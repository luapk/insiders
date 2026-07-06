import { createHash, timingSafeEqual } from 'node:crypto';

// Shared access check for all API routes. The app password lives ONLY in the
// APP_PASSWORD Vercel environment variable — never in client code. Clients send
// it via the x-app-key header (collected by the lock screen).
//
// Files prefixed with an underscore inside /api are not exposed as routes.

export function isAuthorized(req) {
  const secret = process.env.APP_PASSWORD;
  const supplied = req.headers['x-app-key'];
  if (!secret || typeof supplied !== 'string' || !supplied) return false;
  // Hash both sides so timingSafeEqual gets equal-length buffers.
  const a = createHash('sha256').update(supplied).digest();
  const b = createHash('sha256').update(secret).digest();
  return timingSafeEqual(a, b);
}

export function requireAuth(req, res) {
  if (!process.env.APP_PASSWORD) {
    res.status(500).json({
      error: 'APP_PASSWORD is not set. Add it to your Vercel project environment variables.',
    });
    return false;
  }
  if (!isAuthorized(req)) {
    res.status(401).json({ error: 'Unauthorized — sign in again.' });
    return false;
  }
  return true;
}
