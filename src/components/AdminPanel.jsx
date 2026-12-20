import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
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

const SESSION_KEY = 'vh_admin_password';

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
        quality: 0.86,
        currentSrc: heroArchImg,
      },
      {
        id: 'gallery-1',
        label: 'Gallery Photo 1 — Forever Begins Here',
        repoPath: 'src/assets/couple/gallery-1.jpg',
        ratio: '3:4 or 4:5 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
        currentSrc: gallery1Img,
      },
      {
        id: 'gallery-2',
        label: 'Gallery Photo 2 — Golden Evenings',
        repoPath: 'src/assets/couple/gallery-2.jpg',
        ratio: '3:4 or 4:5 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
        currentSrc: gallery2Img,
      },
      {
        id: 'gallery-3',
        label: 'Gallery Photo 3 — Dandiya Nights',
        repoPath: 'src/assets/couple/gallery-3.jpg',
        ratio: '3:4 or 4:5 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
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
        maxDimension: 1280,
        quality: 0.84,
        currentSrc: envelopeBgImg,
      },
      {
        id: 'temple-arch',
        label: 'Slide 1 — Temple Archway Backdrop',
        repoPath: 'src/assets/temple-arch.jpg',
        ratio: '9:16 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1400,
        quality: 0.85,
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
        maxDimension: 820,
        transparent: true,
        currentSrc: ganpatiImg,
      },
      {
        id: 'floral-crown',
        label: 'Floral Crown Divider',
        repoPath: 'src/assets/floral-crown.png',
        ratio: 'Transparent PNG',
        mimeType: 'image/png',
        maxDimension: 960,
        transparent: true,
        currentSrc: floralCrownImg,
      },
      {
        id: 'floral-corner',
        label: 'Corner Rose Spray',
        repoPath: 'src/assets/floral-corner.png',
        ratio: 'Transparent PNG',
        mimeType: 'image/png',
        maxDimension: 800,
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

async function callAdminApi(payload) {
  const res = await fetch('/api/admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    // non-JSON response (e.g. local Vite dev without serverless runtime)
    if (res.status === 404) {
      throw new Error('Admin upload API works on your live Vercel link (not local Vite dev).');
    }
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status}).`);
  }
  return data;
}

function ImageSlotCard({ item, password, liveOverride, onPublished }) {
  const [pending, setPending] = useState(null);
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
        quality: item.quality || 0.86,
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
      await callAdminApi({
        action: 'upload',
        password,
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
              <span>Saved! Live invite updates in ~30&ndash;45s.</span>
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
                  <span>Preparing...</span>
                </>
              ) : (
                <>
                  <ImagePlus className="h-3.5 w-3.5 text-[#E8CC82]" />
                  <span>Change Image</span>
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
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5" />
                    <span>Save &amp; Publish</span>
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
  const [password, setPassword] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [liveOverrides, setLiveOverrides] = useState({});

  // Auto-restore password during same tab session
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (!saved) return;
    setAuthLoading(true);
    callAdminApi({ action: 'verify', password: saved })
      .then(() => {
        setPassword(saved);
        setAuthenticated(true);
      })
      .catch(() => {
        sessionStorage.removeItem(SESSION_KEY);
      })
      .finally(() => setAuthLoading(false));
  }, []);

  // Load latest live images after login (reflects recent saves even while rebuilding)
  useEffect(() => {
    if (!authenticated || !password) return;
    let cancelled = false;
    const allItems = SECTIONS.flatMap((s) => s.items);
    Promise.all(
      allItems.map(async (item) => {
        try {
          const data = await callAdminApi({
            action: 'preview',
            password,
            repoPath: item.repoPath,
            mimeType: item.mimeType,
          });
          return [item.id, data.dataUrl || null];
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
  }, [authenticated, password]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await callAdminApi({ action: 'verify', password: inputPassword });
      sessionStorage.setItem(SESSION_KEY, inputPassword);
      setPassword(inputPassword);
      setAuthenticated(true);
      setInputPassword('');
    } catch (err) {
      setAuthError(err.message || 'Incorrect password.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setPassword('');
    setAuthenticated(false);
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
              Vandip &amp; Hiral &bull; Wedding Invite
            </p>
            <h1 className="font-serif-editorial mt-0.5 text-2xl font-semibold text-[#FFF6E5]">
              Manage Photos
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

            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E8CC82]/35 bg-[#26050D] px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6F0]/90 transition hover:bg-[#4A0E1C]"
              >
                <LogOut className="h-3.5 w-3.5 text-[#E8CC82]" />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </header>

        {/* SIMPLE PASSWORD LOGIN */}
        {!authenticated ? (
          <div className="mx-auto max-w-sm rounded-3xl border border-[#E8CC82]/45 bg-[#FAF6F0] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C49A45]/50 bg-[#4A0E1C] text-[#F5DF9F]">
              <Lock className="h-6 w-6" />
            </div>

            <h2 className="font-serif-editorial mt-4 text-center text-2xl font-semibold text-[#4A0E1C]">
              Welcome
            </h2>
            <p className="mt-1.5 text-center text-[13px] leading-relaxed text-[#6E5255]">
              Enter your password to change or upload photos for the wedding invitation.
            </p>

            <form onSubmit={handleLogin} className="mt-6 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="font-cinzel mb-1.5 block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#967028]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={inputPassword}
                    onChange={(e) => setInputPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-[#C49A45]/45 bg-white py-3 pr-11 pl-3.5 text-[14px] text-[#2F1D1E] placeholder-[#9C8285] focus:border-[#4A0E1C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#6E5255] hover:text-[#4A0E1C]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* CLIENT DASHBOARD */
          <div className="space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E8CC82]/30 bg-[#FAF6F0]/95 px-5 py-3.5 text-[12.5px] text-[#4A0E1C]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                <span>Tap <strong>Change Image</strong> on any section below, then <strong>Save &amp; Publish</strong>.</span>
              </div>
              <span className="text-[11px] text-[#7D6164]">
                Live site updates in ~30&ndash;45 seconds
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
                      password={password}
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
