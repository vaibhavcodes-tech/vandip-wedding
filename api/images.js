import { get } from '@vercel/blob';

const MANIFEST_PATH = 'wedding-config/images.json';
const ALLOWED_IMAGE_PATH = /^wedding-images\/[a-z0-9-]+-\d+\.(jpg|png)$/i;

/**
 * Resolves Vercel Blob credentials for all supported Vercel setups:
 * 1. Standard BLOB_READ_WRITE_TOKEN
 * 2. Custom-prefixed *_READ_WRITE_TOKEN
 * 3. Vercel OIDC with BLOB_STORE_ID (or prefixed *_STORE_ID starting with store_)
 */
export function getBlobAuth() {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return { ready: true, options: {}, mode: 'read-write-token' };
  }
  const prefixedTokenKey = Object.keys(process.env).find(
    (k) => k.endsWith('_READ_WRITE_TOKEN') && process.env[k]
  );
  if (prefixedTokenKey) {
    return {
      ready: true,
      options: { token: process.env[prefixedTokenKey] },
      mode: 'prefixed-token',
    };
  }
  if (process.env.BLOB_STORE_ID) {
    return { ready: true, options: {}, mode: 'oidc' };
  }
  const prefixedStoreIdKey = Object.keys(process.env).find(
    (k) =>
      k.endsWith('_STORE_ID') &&
      typeof process.env[k] === 'string' &&
      process.env[k].startsWith('store_')
  );
  if (prefixedStoreIdKey) {
    return {
      ready: true,
      options: { storeId: process.env[prefixedStoreIdKey] },
      mode: 'prefixed-oidc',
    };
  }
  return { ready: false, options: {}, mode: 'none' };
}

export async function readImageManifest() {
  const auth = getBlobAuth();
  if (!auth.ready) {
    return {};
  }
  const result = await get(MANIFEST_PATH, {
    access: 'private',
    useCache: false,
    ...auth.options,
  });
  if (!result || result.statusCode !== 200 || !result.stream) {
    return {};
  }
  try {
    const json = await new Response(result.stream).json();
    return json && typeof json === 'object' ? json : {};
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const rawFile = Array.isArray(req.query?.file) ? req.query.file[0] : req.query?.file;

  // Serve individual uploaded images from Private Vercel Blob storage
  if (typeof rawFile === 'string' && rawFile.length > 0) {
    if (!ALLOWED_IMAGE_PATH.test(rawFile)) {
      return res.status(400).json({ error: 'Invalid image path.' });
    }
    const auth = getBlobAuth();
    if (!auth.ready) {
      return res.status(404).end();
    }
    try {
      const result = await get(rawFile, {
        access: 'private',
        useCache: true,
        ...auth.options,
      });
      if (!result || result.statusCode !== 200 || !result.stream) {
        return res.status(404).end();
      }
      const buffer = Buffer.from(await new Response(result.stream).arrayBuffer());
      const contentType =
        result.blob?.contentType ||
        (rawFile.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg');

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.status(200).send(buffer);
    } catch {
      return res.status(404).end();
    }
  }

  // Return the live image manifest
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  try {
    const images = await readImageManifest();
    return res.status(200).json({ images });
  } catch {
    return res.status(200).json({ images: {} });
  }
}
