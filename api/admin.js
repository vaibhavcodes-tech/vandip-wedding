import crypto from 'node:crypto';

const GITHUB_OWNER = process.env.GITHUB_OWNER || 'vaibhavcodes-tech';
const GITHUB_REPO = process.env.GITHUB_REPO || 'vandip-wedding';
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'main';

// Strict allowlist — only these 9 wedding image files can ever be updated
const ALLOWED_PATHS = new Set([
  'src/assets/couple/hero-arch.jpg',
  'src/assets/couple/gallery-1.jpg',
  'src/assets/couple/gallery-2.jpg',
  'src/assets/couple/gallery-3.jpg',
  'src/assets/envelope-bg.jpg',
  'src/assets/temple-arch.jpg',
  'src/assets/ganpati.png',
  'src/assets/floral-crown.png',
  'src/assets/floral-corner.png',
]);

function safePasswordMatch(input, expected) {
  if (typeof input !== 'string' || typeof expected !== 'string' || !expected) {
    return false;
  }
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function githubHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  const githubToken = process.env.GITHUB_TOKEN;

  if (!adminPassword || !githubToken) {
    return res.status(500).json({
      error: 'Admin service is not configured yet. Please add ADMIN_PASSWORD and GITHUB_TOKEN in Vercel Environment Variables.',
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

  const { action, password, repoPath, base64Content, label, mimeType } = body || {};

  if (!safePasswordMatch(password, adminPassword)) {
    return res.status(401).json({ error: 'Incorrect password. Please try again.' });
  }

  if (action === 'verify') {
    return res.status(200).json({ ok: true });
  }

  const apiBase = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`;

  if (action === 'preview') {
    if (!ALLOWED_PATHS.has(repoPath)) {
      return res.status(400).json({ error: 'Invalid image slot.' });
    }
    const r = await fetch(`${apiBase}/contents/${repoPath}?ref=${encodeURIComponent(GITHUB_BRANCH)}`, {
      headers: githubHeaders(githubToken),
      cache: 'no-store',
    });
    if (!r.ok) {
      return res.status(404).json({ error: 'Could not load current image.' });
    }
    const data = await r.json();
    const cleanBase64 = (data.content || '').replace(/\n/g, '');
    const safeMime = mimeType === 'image/png' ? 'image/png' : 'image/jpeg';
    return res.status(200).json({ dataUrl: `data:${safeMime};base64,${cleanBase64}` });
  }

  if (action === 'upload') {
    if (!ALLOWED_PATHS.has(repoPath)) {
      return res.status(400).json({ error: 'Invalid image slot.' });
    }
    if (typeof base64Content !== 'string' || base64Content.length < 100) {
      return res.status(400).json({ error: 'Missing or invalid image data.' });
    }
    // Safety cap ~4.2 MB base64 (~3.1 MB binary, well within Vercel body limit)
    if (base64Content.length > 4_400_000) {
      return res.status(413).json({ error: 'Image is too large after optimization. Please choose a smaller photo.' });
    }

    // Fetch existing SHA required by GitHub API to overwrite file
    const getRes = await fetch(
      `${apiBase}/contents/${repoPath}?ref=${encodeURIComponent(GITHUB_BRANCH)}`,
      { headers: githubHeaders(githubToken), cache: 'no-store' }
    );
    let sha = null;
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha || null;
    } else if (getRes.status !== 404) {
      return res.status(502).json({ error: 'Could not reach repository storage. Please try again.' });
    }

    const payload = {
      message: `Update ${label || repoPath} via admin panel`,
      content: base64Content,
      branch: GITHUB_BRANCH,
    };
    if (sha) payload.sha = sha;

    const putRes = await fetch(`${apiBase}/contents/${repoPath}`, {
      method: 'PUT',
      headers: {
        ...githubHeaders(githubToken),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!putRes.ok) {
      return res.status(502).json({ error: 'Failed to save image. Please try again in a moment.' });
    }

    return res.status(200).json({ ok: true });
  }

  return res.status(400).json({ error: 'Unknown action.' });
}
