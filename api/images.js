import { list } from '@vercel/blob';

const MANIFEST_PATH = 'wedding-config/images.json';

export async function readImageManifest() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return {};
  }
  const { blobs } = await list({ prefix: MANIFEST_PATH, limit: 1 });
  const manifestBlob = blobs.find((b) => b.pathname === MANIFEST_PATH);
  if (!manifestBlob?.url) {
    return {};
  }
  const res = await fetch(`${manifestBlob.url}?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) return {};
  try {
    const json = await res.json();
    return json && typeof json === 'object' ? json : {};
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  try {
    const images = await readImageManifest();
    return res.status(200).json({ images });
  } catch {
    return res.status(200).json({ images: {} });
  }
}
