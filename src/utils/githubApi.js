export const GITHUB_REPO_OWNER = 'vaibhavcodes-tech';
export const GITHUB_REPO_NAME = 'vandip-wedding';
export const GITHUB_BRANCH = 'main';

const API_BASE = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;

function authHeaders(token) {
  return {
    Authorization: `Bearer ${token.trim()}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

/**
 * Verifies the GitHub token has read/write access to this repository.
 * Note: Fine-grained PATs may not always populate `permissions.push` on GET /repo,
 * so we accept tokens with repo access and catch 403 clearly on write if read-only.
 */
export async function verifyGitHubToken(token) {
  const clean = token.trim();
  if (!clean) throw new Error('Please paste your GitHub Personal Access Token.');

  const res = await fetch(API_BASE, { headers: authHeaders(clean) });
  if (res.status === 401) {
    throw new Error('Invalid or expired GitHub token. Please check and try again.');
  }
  if (res.status === 403) {
    throw new Error('Token does not have permission to access this repository.');
  }
  if (res.status === 404) {
    throw new Error('Repository not found or token lacks access to vaibhavcodes-tech/vandip-wedding.');
  }
  if (!res.ok) {
    throw new Error(`GitHub returned error (${res.status}). Please try again.`);
  }

  const data = await res.json();
  if (data.permissions && data.permissions.push === false) {
    throw new Error('This token is Read-Only. Enable "Contents: Read and Write" permission.');
  }

  // Also fetch authenticated user handle for friendly greeting
  let login = GITHUB_REPO_OWNER;
  try {
    const userRes = await fetch('https://api.github.com/user', { headers: authHeaders(clean) });
    if (userRes.ok) {
      const userData = await userRes.json();
      if (userData?.login) login = userData.login;
    }
  } catch {
    // Non-fatal
  }

  return { login, repo: data.full_name, defaultBranch: data.default_branch || GITHUB_BRANCH };
}

/**
 * Fetches current file SHA from GitHub (required before overwriting via PUT /contents).
 */
async function getFileSha(token, repoPath) {
  const url = `${API_BASE}/contents/${repoPath}?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
  const res = await fetch(url, { headers: authHeaders(token), cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Could not inspect existing file (${res.status}).`);
  }
  const data = await res.json();
  return data.sha || null;
}

/**
 * Fetches the current live file blob URL from GitHub so /admin shows exact latest committed image
 * even right after an upload before Vercel finishes rebuilding.
 */
export async function fetchLiveImageUrl(token, repoPath, mimeType) {
  const url = `${API_BASE}/contents/${repoPath}?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
  const res = await fetch(url, { headers: authHeaders(token), cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data?.content) return null;
  const base64 = data.content.replace(/\n/g, '');
  return `data:${mimeType};base64,${base64}`;
}

/**
 * Commits a replacement image directly to GitHub main branch.
 * Vercel detects the commit and auto-redeploys in ~30-45 seconds.
 */
export async function uploadImageToGitHub({ token, repoPath, base64Content, label }) {
  const sha = await getFileSha(token, repoPath);

  const body = {
    message: `Update ${label} via /admin image manager`,
    content: base64Content,
    branch: GITHUB_BRANCH,
  };
  if (sha) body.sha = sha;

  const res = await fetch(`${API_BASE}/contents/${repoPath}`, {
    method: 'PUT',
    headers: {
      ...authHeaders(token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (res.status === 401 || res.status === 403) {
    throw new Error('Permission denied. Make sure your token has "Contents: Read and Write" access.');
  }
  if (!res.ok) {
    let detail = '';
    try {
      const err = await res.json();
      detail = err.message ? `: ${err.message}` : '';
    } catch {
      // ignore parse failure
    }
    throw new Error(`Upload failed (${res.status})${detail}`);
  }

  return res.json();
}
