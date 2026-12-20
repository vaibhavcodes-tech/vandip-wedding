import { get } from '@vercel/blob';

const MANIFEST_PATH = 'wedding-config/images.json';
const ALLOWED_IMAGE_PATH = /^wedding-images\/[a-z0-9-]+-\d+\.(jpg|png)$/i;

export async function readImageManifest() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return {};
  }
  const result = await get(MANIFEST_PATH, { access: 'private', useCache: false });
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
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return res.status(404).end();
    }
    try {
      const result = await get(rawFile, { access: 'private', useCache: true });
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
