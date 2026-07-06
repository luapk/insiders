import { handleUpload } from '@vercel/blob/client';
import { isAuthorized } from './_auth.js';

// Issues short-lived client-upload tokens so the browser can PUT the restriped
// (ElevenLabs-voiced) MP4 straight to Vercel Blob — client uploads bypass the
// 4.5MB serverless request-body limit that a full MP4 would exceed.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.APP_PASSWORD) {
    return res.status(500).json({
      error: 'APP_PASSWORD is not set. Add it to your Vercel project environment variables.',
    });
  }
  if (!isAuthorized(req)) return res.status(401).json({ error: 'Unauthorized — sign in again.' });

  try {
    const jsonResponse = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ['video/mp4'],
        addRandomSuffix: true,
        maximumSizeInBytes: 100 * 1024 * 1024,
      }),
      // Fires from Vercel's callback after the browser finishes uploading.
      // Nothing to record yet (no database) — kept as the future hook point.
      onUploadCompleted: async () => {},
    });
    return res.status(200).json(jsonResponse);
  } catch (e) {
    return res.status(400).json({ error: e.message || 'Upload token request failed' });
  }
}
