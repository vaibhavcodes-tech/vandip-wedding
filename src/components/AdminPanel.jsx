import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Upload,
  AlertCircle,
  X,
} from 'lucide-react';
import { DEFAULT_IMAGES, useWeddingImages } from '../context/ImagesContext';
import { formatBytes, optimizeImageFile } from '../utils/imageOptimize';

const SESSION_KEY = 'vh_admin_password';

function readSavedPassword() {
  try {
    return sessionStorage.getItem(SESSION_KEY) || '';
  } catch {
    return '';
  }
}

function savePassword(value) {
  try {
    if (value) sessionStorage.setItem(SESSION_KEY, value);
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors (e.g. restricted private browsing)
  }
}

const SECTIONS = [
  {
    group: 'Couple Photos',
    items: [
      {
        id: 'hero-arch',
        label: 'Couple Arch Portrait (Main)',
        ratio: '3:4 Vertical',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
      },
      {
        id: 'gallery-1',
        label: 'Gallery Photo 1 — Forever Begins Here',
        ratio: '3:4 or 4:5',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
      },
      {
        id: 'gallery-2',
        label: 'Gallery Photo 2 — Golden Evenings',
        ratio: '3:4 or 4:5',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
      },
      {
        id: 'gallery-3',
        label: 'Gallery Photo 3 — Dandiya Nights',
        ratio: '3:4 or 4:5',
        mimeType: 'image/jpeg',
        maxDimension: 1200,
        quality: 0.86,
      },
    ],
  },
];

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
    if (res.status === 404) {
      throw new Error('Admin API runs on your live Vercel website (not local Vite dev).');
    }
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status}).`);
  }
  return data;
}

function ImageSlotCard({ item, password, currentSrc, isCustom, onChanged }) {
  const [pending, setPending] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | optimizing | uploading | resetting | success | error
  const [msg, setMsg] = useState('');
  const inputId = `upload-${item.id}`;

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setMsg('');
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
      setMsg(err.message || 'Could not process image.');
      setStatus('error');
    }
  };

  const handlePublish = async () => {
    if (!pending) return;
    setMsg('');
    setStatus('uploading');
    try {
      await callAdminApi({
        action: 'upload',
        password,
        slotId: item.id,
        base64Content: pending.base64Content,
      });
      await onChanged();
      setPending(null);
      setStatus('success');
      setMsg('Updated live!');
      setTimeout(() => setStatus('idle'), 4500);
    } catch (err) {
      setMsg(err.message || 'Upload failed.');
      setStatus('error');
    }
  };

  const handleReset = async () => {
    setMsg('');
    setStatus('resetting');
    try {
      await callAdminApi({
        action: 'reset',
        password,
        slotId: item.id,
      });
      await onChanged();
      setStatus('success');
      setMsg('Restored default photo.');
      setTimeout(() => setStatus('idle'), 3500);
    } catch (err) {
      setMsg(err.message || 'Could not reset image.');
      setStatus('error');
    }
  };

  const previewSrc = pending?.dataUrl || currentSrc || DEFAULT_IMAGES[item.id];

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#C49A45]/35 bg-[#FAF6F0] shadow-[0_8px_24px_rgba(43,7,16,0.14)]">
      {/* Portrait-friendly preview */}
      <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border-b border-[#C49A45]/25 bg-[#EFE6DA]">
        <img
          src={previewSrc}
          alt={item.label}
          className="h-full w-full object-cover object-top"
          draggable={false}
        />
        {pending ? (
          <span className="absolute top-3 left-3 rounded-full bg-[#4A0E1C] px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase text-[#F7E09E] shadow">
            New Preview
          </span>
        ) : isCustom ? (
          <span className="absolute top-3 left-3 rounded-full bg-emerald-800 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-white shadow">
            Custom
          </span>
        ) : null}
        <span className="absolute right-3 bottom-3 rounded-full bg-[#2B0710]/75 px-2.5 py-0.5 text-[10px] font-medium text-[#FAF6F0] backdrop-blur-sm">
          {item.ratio}
        </span>
      </div>

      {/* Info & Mobile Touch Buttons */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-serif-editorial text-[1.15rem] leading-snug font-semibold text-[#4A0E1C] break-words sm:text-[1.2rem]">
            {item.label}
          </h3>

          {pending && (
            <p className="mt-2 rounded-lg border border-[#C49A45]/30 bg-[#F2E9DC] px-2.5 py-1.5 text-[11.5px] text-[#4A0E1C]">
              Ready: <strong>{pending.width}&times;{pending.height}</strong> &bull;{' '}
              {formatBytes(pending.originalBytes)} &rarr;{' '}
              <strong>{formatBytes(pending.optimizedBytes)}</strong>
            </p>
          )}

          {status === 'success' && (
            <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-emerald-700/25 bg-emerald-50 px-2.5 py-2 text-[12px] font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{msg}</span>
            </div>
          )}

          {status === 'error' && msg && (
            <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-red-700/25 bg-red-50 px-2.5 py-2 text-[12px] text-red-800 break-words">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{msg}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          {!pending ? (
            <>
              <input
                id={inputId}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="pointer-events-none absolute h-0 w-0 opacity-0"
              />
              <label
                htmlFor={inputId}
                className="flex min-h-[44px] flex-1 cursor-pointer touch-manipulation select-none items-center justify-center gap-2 rounded-full bg-[#4A0E1C] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase text-[#FAF6F0] transition hover:bg-[#611526] active:bg-[#3A0A16]"
              >
                {status === 'optimizing' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#E8CC82]" />
                    <span>Preparing...</span>
                  </>
                ) : (
                  <>
                    <ImagePlus className="h-4 w-4 text-[#E8CC82]" />
                    <span>Change Image</span>
                  </>
                )}
              </label>

              {isCustom && (
                <button
                  type="button"
                  disabled={status === 'resetting'}
                  onClick={handleReset}
                  title="Restore default image"
                  aria-label="Restore default image"
                  className="flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#F2E9DC] text-[#4A0E1C] transition hover:bg-[#E7DAC6] active:bg-[#DCD0BA] disabled:opacity-50"
                >
                  {status === 'resetting' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RotateCcw className="h-4 w-4" />
                  )}
                </button>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={status === 'uploading'}
                onClick={handlePublish}
                className="flex min-h-[44px] flex-1 cursor-pointer touch-manipulation select-none items-center justify-center gap-2 rounded-full bg-[#4A0E1C] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase text-[#F7E09E] shadow-sm transition hover:bg-[#611526] active:bg-[#3A0A16] disabled:opacity-60"
              >
                {status === 'uploading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    <span>Save Live</span>
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={status === 'uploading'}
                onClick={() => {
                  setPending(null);
                  setMsg('');
                  setStatus('idle');
                }}
                aria-label="Cancel new image"
                className="flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#F2E9DC] text-[#4A0E1C] transition hover:bg-[#E7DAC6] active:bg-[#DCD0BA] disabled:opacity-50"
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
  const { images, overrides, refresh } = useWeddingImages();
  const [password, setPassword] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const saved = readSavedPassword();
    if (!saved) return;
    setAuthLoading(true);
    callAdminApi({ action: 'verify', password: saved })
      .then(() => {
        setPassword(saved);
        setAuthenticated(true);
        refresh();
      })
      .catch(() => {
        savePassword('');
      })
      .finally(() => setAuthLoading(false));
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await callAdminApi({ action: 'verify', password: inputPassword });
      savePassword(inputPassword);
      setPassword(inputPassword);
      setAuthenticated(true);
      setInputPassword('');
      refresh();
    } catch (err) {
      setAuthError(err.message || 'Incorrect password.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    savePassword('');
    setPassword('');
    setAuthenticated(false);
  };

  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-clip bg-[#2B0710] text-[#2F1D1E]"
      style={{
        touchAction: 'pan-y',
        WebkitOverflowScrolling: 'touch',
        paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
        paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        paddingRight: 'max(1rem, env(safe-area-inset-right))',
      }}
    >
      <div className="mx-auto max-w-3xl">
        {/* Top Bar */}
        <header className="mb-6 flex flex-col gap-3.5 rounded-2xl border border-[#E8CC82]/35 bg-[#3A0A16]/90 px-4 py-4 text-[#FAF6F0] shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="font-cinzel text-[9.5px] font-semibold tracking-[0.3em] uppercase text-[#E8CC82] sm:text-[10px]">
              Vandip &amp; Hiral &bull; Wedding Invite
            </p>
            <h1 className="font-serif-editorial mt-0.5 text-[1.45rem] font-semibold text-[#FFF6E5] sm:text-2xl">
              Manage Photos
            </h1>
          </div>

          <div className={`grid gap-2 sm:flex sm:items-center ${authenticated ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <a
              href="/"
              className="inline-flex min-h-[42px] touch-manipulation items-center justify-center gap-1.5 rounded-full border border-[#E8CC82]/45 bg-[#FAF6F0]/10 px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase whitespace-nowrap text-[#F5DF9F] transition hover:bg-[#FAF6F0]/20 active:bg-[#FAF6F0]/25"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span>View Invite</span>
            </a>

            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[42px] cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-full border border-[#E8CC82]/35 bg-[#26050D] px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase whitespace-nowrap text-[#FAF6F0]/90 transition hover:bg-[#4A0E1C] active:bg-[#571222]"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0 text-[#E8CC82]" />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </header>

        {/* PASSWORD LOGIN */}
        {!authenticated ? (
          <div className="mx-auto mt-6 max-w-sm rounded-3xl border border-[#E8CC82]/45 bg-[#FAF6F0] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:mt-10 sm:p-8">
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
                  {/* text-[16px] prevents iPhone Safari auto-zoom on focus */}
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={inputPassword}
                    onChange={(e) => setInputPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    className="h-12 w-full rounded-xl border border-[#C49A45]/45 bg-white pr-12 pl-3.5 text-[16px] text-[#2F1D1E] placeholder-[#9C8285] focus:border-[#4A0E1C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-0.5 flex h-11 w-11 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-xl text-[#6E5255] hover:text-[#4A0E1C]"
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-700/25 bg-red-50 px-3 py-2.5 text-[12.5px] text-red-800 break-words">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="flex min-h-[46px] w-full cursor-pointer touch-manipulation select-none items-center justify-center gap-2 rounded-full bg-[#4A0E1C] px-5 py-3 text-[12px] font-semibold tracking-[0.22em] uppercase text-[#F7E09E] shadow-[0_10px_24px_rgba(74,14,28,0.28)] transition hover:bg-[#611526] active:bg-[#3A0A16] disabled:opacity-60"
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
          /* DASHBOARD */
          <div className="space-y-8">
            {SECTIONS.map((section) => (
              <div key={section.group}>
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="font-cinzel text-[11.5px] font-semibold tracking-[0.26em] uppercase text-[#F5DF9F] sm:text-[12px]">
                    {section.group}
                  </h2>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#E8CC82]/45 to-transparent" />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <ImageSlotCard
                      key={item.id}
                      item={item}
                      password={password}
                      currentSrc={images[item.id]}
                      isCustom={Boolean(overrides[item.id])}
                      onChanged={refresh}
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
