import { isAuthorized } from './_auth.js';

// Lock-screen validation. The client POSTs the entered password (as x-app-key)
// and gets a yes/no — the password itself is only ever compared server-side.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.APP_PASSWORD) {
    return res.status(500).json({
      error: 'APP_PASSWORD is not set. Add it to your Vercel project environment variables.',
    });
  }

  if (isAuthorized(req)) return res.status(200).json({ ok: true });

  // Blunt brute-force damper: make wrong guesses cost a second.
  await new Promise(r => setTimeout(r, 1000));
  return res.status(401).json({ error: 'Wrong password' });
}
