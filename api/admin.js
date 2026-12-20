import crypto from 'node:crypto';
import { del, list, put } from '@vercel/blob';
import { readImageManifest } from './images.js';

const MANIFEST_PATH = 'wedding-config/images.json';

const ALLOWED_SLOTS = {
  'hero-arch': { ext: 'jpg', contentType: 'image/jpeg' },
  'gallery-1': { ext: 'jpg', contentType: 'image/jpeg' },
  'gallery-2': { ext: 'jpg', contentType: 'image/jpeg' },
  'gallery-3': { ext: 'jpg', contentType: 'image/jpeg' },
  'envelope-bg': { ext: 'jpg', contentType: 'image/jpeg' },
  'temple-arch': { ext: 'jpg', contentType: 'image/jpeg' },
  ganpati: { ext: 'png', contentType: 'image/png' },
  'floral-crown': { ext: 'png', contentType: 'image/png' },
  'floral-corner': { ext: 'png', contentType: 'image/png' },
};

function safePasswordMatch(input, expected) {
  if (typeof input !== 'string' || typeof expected !== 'string' || !expected) {
    return false;
  }
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({
      error: 'ADMIN_PASSWORD is not set yet in Vercel Environment Variables.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid request body.' });
    }
  }

  const { action, password, slotId, base64Content } = body || {};

  if (!safePasswordMatch(password, adminPassword)) {
    return res.status(401).json({ error: 'Incorrect password. Please try again.' });
  }

  if (action === 'verify') {
    return res.status(200).json({
      ok: true,
      storageReady: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(500).json({
      error: 'Vercel Blob storage is not connected yet. Add a Blob store in Vercel → Storage.',
    });
  }

  const slot = ALLOWED_SLOTS[slotId];
  if (!slot) {
    return res.status(400).json({ error: 'Invalid image section.' });
  }

  if (action === 'upload') {
    if (typeof base64Content !== 'string' || base64Content.length < 100) {
      return res.status(400).json({ error: 'Missing image data.' });
    }
    if (base64Content.length > 4_400_000) {
      return res.status(413).json({ error: 'Image is too large. Please pick a smaller photo.' });
    }

    const buffer = Buffer.from(base64Content, 'base64');
    const filename = `wedding-images/${slotId}-${Date.now()}.${slot.ext}`;

    const current = await readImageManifest();
    const previousUrl = current[slotId];

    // Upload the new image first (so the live slot never breaks if upload fails)
    const uploaded = await put(filename, buffer, {
      access: 'public',
      contentType: slot.contentType,
      addRandomSuffix: false,
    });

    const updated = { ...current, [slotId]: uploaded.url };

    await put(MANIFEST_PATH, JSON.stringify(updated), {
      access: 'public',
      contentType: 'application/json',
      allowOverwrite: true,
      addRandomSuffix: false,
    });

    // AWAIT full cleanup of ALL old blobs for this slot so Vercel doesn't freeze before deletion finishes
    try {
      const { blobs } = await list({ prefix: `wedding-images/${slotId}-` });
      const urlsToDelete = new Set(
        blobs.map((b) => b.url).filter((url) => url && url !== uploaded.url)
      );
      if (previousUrl && previousUrl !== uploaded.url) {
        urlsToDelete.add(previousUrl);
      }
      if (urlsToDelete.size > 0) {
        await del([...urlsToDelete]);
      }
    } catch {
      // Non-fatal — new image is already live
    }

    return res.status(200).json({ ok: true, url: uploaded.url, images: updated });
  }

  if (action === 'reset') {
    const current = await readImageManifest();
    const previousUrl = current[slotId];
    const updated = { ...current };
    delete updated[slotId];

    await put(MANIFEST_PATH, JSON.stringify(updated), {
      access: 'public',
      contentType: 'application/json',
      allowOverwrite: true,
      addRandomSuffix: false,
    });

    // AWAIT deletion of all uploaded blobs for this slot to free storage immediately
    try {
      const { blobs } = await list({ prefix: `wedding-images/${slotId}-` });
      const urlsToDelete = new Set(blobs.map((b) => b.url).filter(Boolean));
      if (previousUrl) urlsToDelete.add(previousUrl);
      if (urlsToDelete.size > 0) {
        await del([...urlsToDelete]);
      }
    } catch {
      // Non-fatal
    }

    return res.status(200).json({ ok: true, images: updated });
  }

  return res.status(400).json({ error: 'Unknown action.' });
}
