import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  ShieldCheck,
  Upload,
  AlertCircle,
  X,
} from 'lucide-react';
import {
  GITHUB_REPO_OWNER,
  GITHUB_REPO_NAME,
  verifyGitHubToken,
  uploadImageToGitHub,
  fetchLiveImageUrl,
} from '../utils/githubApi';
import { formatBytes, optimizeImageFile } from '../utils/imageOptimize';

// Current bundled site images (instant default previews)
import heroArchImg from '../assets/couple/hero-arch.jpg';
import gallery1Img from '../assets/couple/gallery-1.jpg';
import gallery2Img from '../assets/couple/gallery-2.jpg';
import gallery3Img from '../assets/couple/gallery-3.jpg';
import envelopeBgImg from '../assets/envelope-bg.jpg';
import templeArchImg from '../assets/temple-arch.jpg';
import ganpatiImg from '../assets/ganpati.png';
import floralCrownImg from '../assets/floral-crown.png';
import floralCornerImg from '../assets/floral-corner.png';

const SESSION_KEY = 'vh_admin_gh_token';

const SECTIONS = [
  {
    group: 'Couple Photos',
    items: [
      {
        id: 'hero-arch',
        label: 'Couple Arch Portrait (Main)',
        repoPath: 'src/assets/couple/hero-arch.jpg',
        ratio: '3:4 Vertical Portrait',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.88,
        currentSrc: heroArchImg,
      },
      {
        id: 'gallery-1',
        label: 'Gallery Photo 1 — Forever Begins Here',
        repoPath: 'src/assets/couple/gallery-1.jpg',
        ratio: '3:4 or 4:5 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.88,
        currentSrc: gallery1Img,
      },
      {
        id: 'gallery-2',
        label: 'Gallery Photo 2 — Golden Evenings',
        repoPath: 'src/assets/couple/gallery-2.jpg',
        ratio: '3:4 or 4:5 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.88,
        currentSrc: gallery2Img,
      },
      {
        id: 'gallery-3',
        label: 'Gallery Photo 3 — Dandiya Nights',
        repoPath: 'src/assets/couple/gallery-3.jpg',
        ratio: '3:4 or 4:5 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.88,
        currentSrc: gallery3Img,
      },
    ],
  },
  {
    group: 'Opening & Backgrounds',
    items: [
      {
        id: 'envelope-bg',
        label: 'Envelope & Save-the-Date Background',
        repoPath: 'src/assets/envelope-bg.jpg',
        ratio: '3:4 Vertical Texture',
        mimeType: 'image/jpeg',
        maxDimension: 1400,
        quality: 0.86,
        currentSrc: envelopeBgImg,
      },
      {
        id: 'temple-arch',
        label: 'Slide 1 — Temple Archway Backdrop',
        repoPath: 'src/assets/temple-arch.jpg',
        ratio: '9:16 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1440,
        quality: 0.88,
        currentSrc: templeArchImg,
      },
    ],
  },
  {
    group: 'Sacred & Floral Artwork (Transparent PNG)',
    items: [
      {
        id: 'ganpati',
        label: 'Lord Ganesha Motif',
        repoPath: 'src/assets/ganpati.png',
        ratio: 'Transparent PNG',
        mimeType: 'image/png',
        maxDimension: 960,
        transparent: true,
        currentSrc: ganpatiImg,
      },
      {
        id: 'floral-crown',
        label: 'Floral Crown Divider',
        repoPath: 'src/assets/floral-crown.png',
        ratio: 'Transparent PNG',
        mimeType: 'image/png',
        maxDimension: 1100,
        transparent: true,
        currentSrc: floralCrownImg,
      },
      {
        id: 'floral-corner',
        label: 'Corner Rose Spray',
        repoPath: 'src/assets/floral-corner.png',
        ratio: 'Transparent PNG',
        mimeType: 'image/png',
        maxDimension: 960,
        transparent: true,
        currentSrc: floralCornerImg,
      },
    ],
  },
];

const CHECKER_STYLE = {
  backgroundImage:
    'linear-gradient(45deg, #e7ded2 25%, transparent 25%), linear-gradient(-45deg, #e7ded2 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e7ded2 75%), linear-gradient(-45deg, transparent 75%, #e7ded2 75%)',
  backgroundSize: '18px 18px',
  backgroundPosition: '0 0, 0 9px, 9px -9px, -9px 0px',
  backgroundColor: '#f8f4ed',
};

function ImageSlotCard({ item, token, liveOverride, onPublished }) {
  const [pending, setPending] = useState(null); // { dataUrl, base64Content, width, height, originalBytes, optimizedBytes }
  const [status, setStatus] = useState('idle'); // idle | optimizing | uploading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMsg('');
    setStatus('optimizing');
    try {
      const optimized = await optimizeImageFile(file, {
        mimeType: item.mimeType,
        maxDimension: item.maxDimension,
        quality: item.quality || 0.88,
      });
      setPending(optimized);
      setStatus('idle');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to prepare image.');
      setStatus('error');
    }
  };

  const handlePublish = async () => {
    if (!pending) return;
    setErrorMsg('');
    setStatus('uploading');
    try {
      await uploadImageToGitHub({
        token,
        repoPath: item.repoPath,
        base64Content: pending.base64Content,
        label: item.label,
      });
      onPublished(item.id, pending.dataUrl);
      setPending(null);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setErrorMsg(err.message || 'Upload failed.');
      setStatus('error');
    }
  };

  const previewSrc = pending?.dataUrl || liveOverride || item.currentSrc;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#C49A45]/35 bg-[#FAF6F0] shadow-[0_8px_24px_rgba(43,7,16,0.12)]">
      {/* Preview Box */}
      <div
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#C49A45]/25"
        style={item.transparent ? CHECKER_STYLE : { backgroundColor: '#EFE6DA' }}
      >
        <img
          src={previewSrc}
          alt={item.label}
          className={`h-full w-full ${
            item.transparent ? 'object-contain p-3' : 'object-cover object-top'
          }`}
        />
        {pending && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-[#4A0E1C] px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase text-[#F7E09E] shadow">
            New Preview
          </span>
        )}
        <span className="absolute right-2.5 bottom-2.5 rounded-full bg-[#2B0710]/75 px-2.5 py-0.5 text-[10px] font-medium text-[#FAF6F0] backdrop-blur-sm">
          {item.ratio}
        </span>
      </div>

      {/* Info & Controls */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-serif-editorial text-[1.18rem] leading-snug font-semibold text-[#4A0E1C]">
            {item.label}
          </h3>
          <p className="mt-0.5 truncate font-mono text-[10.5px] text-[#7D6164]">{item.repoPath}</p>

          {pending && (
            <p className="mt-2 rounded-lg border border-[#C49A45]/30 bg-[#F2E9DC] px-2.5 py-1.5 text-[11px] text-[#4A0E1C]">
              Ready: <strong>{pending.width}&times;{pending.height}</strong> &bull;{' '}
              {formatBytes(pending.originalBytes)} &rarr;{' '}
              <strong>{formatBytes(pending.optimizedBytes)}</strong>
            </p>
          )}

          {status === 'success' && (
            <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-emerald-700/25 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>Published! Live site updates in ~30&ndash;45s.</span>
            </div>
          )}

          {errorMsg && (
            <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-red-700/25 bg-red-50 px-2.5 py-1.5 text-[11px] text-red-800">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          {!pending ? (
            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#4A0E1C]/20 bg-[#4A0E1C] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#FAF6F0] transition hover:bg-[#611526] active:scale-[0.98]">
              {status === 'optimizing' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#E8CC82]" />
                  <span>Optimizing...</span>
                </>
              ) : (
                <>
                  <ImagePlus className="h-3.5 w-3.5 text-[#E8CC82]" />
                  <span>Replace Image</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          ) : (
            <>
              <button
                type="button"
                disabled={status === 'uploading'}
                onClick={handlePublish}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A0E1C] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F7E09E] shadow-sm transition hover:bg-[#611526] disabled:opacity-60"
              >
                {status === 'uploading' ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Publishing...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5" />
                    <span>Publish Live</span>
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={status === 'uploading'}
                onClick={() => {
                  setPending(null);
                  setErrorMsg('');
                  setStatus('idle');
                }}
                aria-label="Cancel new image"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#F2E9DC] text-[#4A0E1C] transition hover:bg-[#E7DAC6] disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [token, setToken] = useState('');
  const [inputToken, setInputToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [guideOpen, setGuideOpen] = useState(false);
  const [liveOverrides, setLiveOverrides] = useState({});

  // Restore session token if already unlocked in this tab
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (!saved) return;
    setAuthLoading(true);
    verifyGitHubToken(saved)
      .then((info) => {
        setToken(saved);
        setAuthUser(info);
      })
      .catch(() => {
        sessionStorage.removeItem(SESSION_KEY);
      })
      .finally(() => setAuthLoading(false));
  }, []);

  // Refresh latest committed images from GitHub once signed in (useful right after publishing!)
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    const allItems = SECTIONS.flatMap((s) => s.items);
    Promise.all(
      allItems.map(async (item) => {
        try {
          const url = await fetchLiveImageUrl(token, item.repoPath, item.mimeType);
          return [item.id, url];
        } catch {
          return [item.id, null];
        }
      })
    ).then((pairs) => {
      if (cancelled) return;
      const map = {};
      for (const [id, url] of pairs) {
        if (url) map[id] = url;
      }
      setLiveOverrides((prev) => ({ ...prev, ...map }));
    });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const info = await verifyGitHubToken(inputToken);
      const clean = inputToken.trim();
      sessionStorage.setItem(SESSION_KEY, clean);
      setToken(clean);
      setAuthUser(info);
      setInputToken('');
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setToken('');
    setAuthUser(null);
    setLiveOverrides({});
  };

  const handlePublished = (id, dataUrl) => {
    setLiveOverrides((prev) => ({ ...prev, [id]: dataUrl }));
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#2B0710] px-4 py-8 text-[#2F1D1E] sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Top Bar */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8CC82]/35 bg-[#3A0A16]/90 px-5 py-4 text-[#FAF6F0] shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          <div>
            <p className="font-cinzel text-[10px] font-semibold tracking-[0.34em] uppercase text-[#E8CC82]">
              Vandip &amp; Hiral &bull; Image Manager
            </p>
            <h1 className="font-serif-editorial mt-0.5 text-2xl font-semibold text-[#FFF6E5]">
              Admin Panel
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CC82]/45 bg-[#FAF6F0]/10 px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5DF9F] transition hover:bg-[#FAF6F0]/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Invite</span>
            </a>

            {authUser && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E8CC82]/35 bg-[#26050D] px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6F0]/90 transition hover:bg-[#4A0E1C]"
              >
                <LogOut className="h-3.5 w-3.5 text-[#E8CC82]" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </header>

        {/* LOGIN GATE */}
        {!authUser ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#E8CC82]/45 bg-[#FAF6F0] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C49A45]/50 bg-[#4A0E1C] text-[#F5DF9F]">
              <Lock className="h-6 w-6" />
            </div>

            <h2 className="font-serif-editorial mt-4 text-center text-2xl font-semibold text-[#4A0E1C]">
              Owner Authentication
            </h2>
            <p className="mt-1.5 text-center text-[12.5px] leading-relaxed text-[#6E5255]">
              Sign in with your GitHub Fine-Grained Token scoped to{' '}
              <strong className="text-[#4A0E1C]">
                {GITHUB_REPO_OWNER}/{GITHUB_REPO_NAME}
              </strong>
              . Your token stays only in this browser tab and is never saved in code.
            </p>

            <form onSubmit={handleLogin} className="mt-6 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="gh-token"
                  className="font-cinzel mb-1.5 block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#967028]"
                >
                  GitHub Personal Access Token
                </label>
                <div className="relative">
                  <input
                    id="gh-token"
                    type={showToken ? 'text' : 'password'}
                    required
                    value={inputToken}
                    onChange={(e) => setInputToken(e.target.value)}
                    placeholder="github_pat_..."
                    autoComplete="off"
                    className="w-full rounded-xl border border-[#C49A45]/45 bg-white py-3 pr-11 pl-3.5 font-mono text-[13px] text-[#2F1D1E] placeholder-[#9C8285] focus:border-[#4A0E1C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowToken((v) => !v)}
                    aria-label={showToken ? 'Hide token' : 'Show token'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#6E5255] hover:text-[#4A0E1C]"
                  >
                    {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-700/25 bg-red-50 px-3 py-2.5 text-[12px] text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A0E1C] px-5 py-3 text-[11.5px] font-semibold tracking-[0.22em] uppercase text-[#F7E09E] shadow-[0_10px_24px_rgba(74,14,28,0.28)] transition hover:bg-[#611526] disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>Unlock Image Manager</span>
                  </>
                )}
              </button>
            </form>

            {/* Collapsible 60-Second Setup Guide */}
            <div className="mt-6 border-t border-[#C49A45]/25 pt-4">
              <button
                type="button"
                onClick={() => setGuideOpen((o) => !o)}
                className="flex w-full cursor-pointer items-center justify-between text-left text-[12px] font-medium text-[#4A0E1C]"
              >
                <span>How to create your free GitHub token (60 sec)</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#967028] transition-transform ${
                    guideOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {guideOpen && (
                <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-[11.5px] leading-relaxed text-[#5C4144]">
                  <li>
                    Go to <strong>github.com → Settings → Developer settings → Personal access tokens → Fine-grained tokens</strong>.
                  </li>
                  <li>Click <strong>Generate new token</strong> and name it <em>vandip-wedding-admin</em>.</li>
                  <li>
                    Under <strong>Repository access</strong>, select <strong>Only select repositories</strong> → choose <strong>{GITHUB_REPO_NAME}</strong>.
                  </li>
                  <li>
                    Under <strong>Repository permissions → Contents</strong>, pick <strong>Read and write</strong>.
                  </li>
                  <li>Click <strong>Generate token</strong>, copy it, and paste it above.</li>
                </ol>
              )}
            </div>
          </div>
        ) : (
          /* AUTHENTICATED DASHBOARD */
          <div className="space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8CC82]/30 bg-[#FAF6F0]/95 px-5 py-3.5 text-[12.5px] text-[#4A0E1C]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                <span>
                  Signed in as <strong>@{authUser.login}</strong> &bull; Connected to{' '}
                  <strong>{authUser.repo}</strong>
                </span>
              </div>
              <span className="text-[11px] text-[#7D6164]">
                Every upload auto-publishes via Vercel in ~30&ndash;45s
              </span>
            </div>

            {SECTIONS.map((section) => (
              <div key={section.group}>
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="font-cinzel text-[12px] font-semibold tracking-[0.26em] uppercase text-[#F5DF9F]">
                    {section.group}
                  </h2>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#E8CC82]/45 to-transparent" />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item) => (
                    <ImageSlotCard
                      key={item.id}
                      item={item}
                      token={token}
                      liveOverride={liveOverrides[item.id]}
                      onPublished={handlePublished}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
