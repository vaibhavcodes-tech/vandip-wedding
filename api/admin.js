import crypto from 'node:crypto';
import { del, list, put } from '@vercel/blob';
import { getBlobAuth, readImageManifest } from './images.js';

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

async function deleteOldSlotBlobs(slotId, keepPathname, authOptions) {
  try {
    const { blobs } = await list({
      prefix: `wedding-images/${slotId}-`,
      ...authOptions,
    });
    const urlsToDelete = blobs
      .filter((b) => b.url && b.pathname !== keepPathname)
      .map((b) => b.url);
    if (urlsToDelete.length > 0) {
      await del(urlsToDelete, authOptions);
    }
  } catch {
    // Non-fatal — manifest update already succeeded
  }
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

  const auth = getBlobAuth();

  if (action === 'verify') {
    return res.status(200).json({
      ok: true,
      storageReady: auth.ready,
    });
  }

  if (!auth.ready) {
    const hasAnyBlobVar = Object.keys(process.env).filter((k) =>
      /BLOB|STORE_ID|OIDC/i.test(k)
    );
    const hint = hasAnyBlobVar.length
      ? ` Found env keys: ${hasAnyBlobVar.join(', ')}.`
      : ' No BLOB_READ_WRITE_TOKEN or BLOB_STORE_ID found in Production.';
    return res.status(500).json({
      error: `Vercel Blob storage is not connected to this deployment.${hint} In Vercel open Storage → vandip-weds-hiral-blob → Settings and confirm Production is checked, then Redeploy.`,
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

    try {
      const buffer = Buffer.from(base64Content, 'base64');
      const filename = `wedding-images/${slotId}-${Date.now()}.${slot.ext}`;
      const current = await readImageManifest();

      // Upload to Private Vercel Blob store first (so live slot never breaks on error)
      await put(filename, buffer, {
        access: 'private',
        contentType: slot.contentType,
        addRandomSuffix: false,
        ...auth.options,
      });

      // Serve via /api/images?file=... so Private Blob images render cleanly for every guest
      const proxyUrl = `/api/images?file=${encodeURIComponent(filename)}`;
      const updated = { ...current, [slotId]: proxyUrl };

      await put(MANIFEST_PATH, JSON.stringify(updated), {
        access: 'private',
        contentType: 'application/json',
        allowOverwrite: true,
        addRandomSuffix: false,
        ...auth.options,
      });

      // AWAIT deletion of all previous blobs for this slot so zero old files accumulate
      await deleteOldSlotBlobs(slotId, filename, auth.options);

      return res.status(200).json({ ok: true, url: proxyUrl, images: updated });
    } catch (err) {
      return res.status(500).json({
        error: err?.message || 'Failed to save image to storage.',
      });
    }
  }

  if (action === 'reset') {
    try {
      const current = await readImageManifest();
      const updated = { ...current };
      delete updated[slotId];

      await put(MANIFEST_PATH, JSON.stringify(updated), {
        access: 'private',
        contentType: 'application/json',
        allowOverwrite: true,
        addRandomSuffix: false,
        ...auth.options,
      });

      // AWAIT deletion of all uploaded blobs for this slot immediately
      await deleteOldSlotBlobs(slotId, null, auth.options);

      return res.status(200).json({ ok: true, images: updated });
    } catch (err) {
      return res.status(500).json({
        error: err?.message || 'Failed to reset image.',
      });
    }
  }

  return res.status(400).json({ error: 'Unknown action.' });
}
