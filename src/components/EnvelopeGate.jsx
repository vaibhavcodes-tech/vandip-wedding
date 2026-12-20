import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import envelopeBg from '../assets/envelope-bg.jpg';
import templeArch from '../assets/temple-arch.jpg';
import WaxSealCrest from './WaxSealCrest';
import { WEDDING } from '../data/weddingData';

const GOLD_DUST = [
  { left: '8%', top: '76%', size: 3.5, delay: 0, dur: 6.2 },
  { left: '15%', top: '62%', size: 2.5, delay: 1.4, dur: 7.4 },
  { left: '22%', top: '84%', size: 3, delay: 2.8, dur: 6.8 },
  { left: '11%', top: '48%', size: 2.5, delay: 0.7, dur: 8.1 },
  { left: '26%', top: '56%', size: 2, delay: 3.5, dur: 7.0 },
  { left: '74%', top: '58%', size: 2.5, delay: 1.1, dur: 7.6 },
  { left: '82%', top: '80%', size: 3.5, delay: 2.2, dur: 6.4 },
  { left: '89%', top: '64%', size: 2.5, delay: 0.4, dur: 7.8 },
  { left: '78%', top: '46%', size: 2, delay: 3.1, dur: 8.2 },
  { left: '92%', top: '74%', size: 3, delay: 1.9, dur: 6.6 },
];

const TWINKLE_STARS = [
  { left: '13%', top: '54%', size: 12, delay: 0.2, dur: 3.2 },
  { left: '24%', top: '70%', size: 9, delay: 1.5, dur: 3.8 },
  { left: '10%', top: '78%', size: 10, delay: 2.3, dur: 3.4 },
  { left: '85%', top: '52%', size: 12, delay: 0.9, dur: 3.5 },
  { left: '76%', top: '68%', size: 9, delay: 2.1, dur: 3.1 },
  { left: '89%', top: '79%', size: 11, delay: 1.2, dur: 3.9 },
];

function EnvelopeGoldAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {/* Gentle slow-rising golden dust particles along left & right sides */}
      {GOLD_DUST.map((d, i) => (
        <motion.span
          key={`dust-${i}`}
          className="absolute rounded-full"
          style={{
            left: d.left,
            top: d.top,
            width: `${d.size}px`,
            height: `${d.size}px`,
            background: 'radial-gradient(circle, #FFF5C8 0%, #E8C468 65%, transparent 100%)',
            boxShadow: '0 0 8px rgba(245, 223, 159, 0.85)',
          }}
          animate={{
            y: [0, -54, -84],
            opacity: [0, 0.85, 0],
            scale: [0.6, 1.15, 0.5],
          }}
          transition={{
            duration: d.dur,
            delay: d.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Subtle twinkling 4-point antique-gold stars flanking the seal */}
      {TWINKLE_STARS.map((s, i) => (
        <motion.svg
          key={`star-${i}`}
          viewBox="0 0 24 24"
          className="absolute text-[#F7E09E] drop-shadow-[0_0_6px_rgba(245,223,159,0.75)]"
          style={{ left: s.left, top: s.top, width: `${s.size}px`, height: `${s.size}px` }}
          fill="currentColor"
          animate={{
            opacity: [0.15, 0.95, 0.15],
            scale: [0.65, 1.15, 0.65],
            rotate: [0, 18, 0],
          }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path d="M12 0C12.7 7.4 16.6 11.3 24 12C16.6 12.7 12.7 16.6 12 24C11.3 16.6 7.4 12.7 0 12C7.4 11.3 11.3 7.4 12 0Z" />
        </motion.svg>
      ))}
    </div>
  );
}

export default function EnvelopeGate({ isOpen, onOpen }) {
  const [stage, setStage] = useState('sealed'); // sealed -> opening -> done

  const handleTapOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setTimeout(() => {
      onOpen();
    }, 680);
    setTimeout(() => {
      setStage('done');
    }, 1750);
  };

  if (isOpen && stage === 'done') return null;

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="envelope-gate"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#2B0710]"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'opening' ? 0 : 1 }}
          transition={{ duration: 0.75, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ambient warm glow behind the envelope */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(212, 171, 83, 0.22) 0%, rgba(74, 14, 28, 0.65) 45%, rgba(25, 3, 8, 0.98) 100%)',
            }}
          />

          {/* Centered mobile-ratio envelope shell */}
          <div
            className="relative h-[100dvh] w-full max-w-[460px] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.75)]"
            style={{ perspective: '1400px' }}
          >
            {/* Sunlit Temple Archway peek revealed as envelope curtains part */}
            <div className="absolute inset-0">
              <img
                src={templeArch}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* LEFT SILK CURTAIN / EMBOSSED FLAP */}
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
              initial={{ x: '0%' }}
              animate={{ x: stage === 'opening' ? '-102%' : '0%' }}
              transition={{ duration: 1.15, delay: 0.32, ease: [0.65, 0, 0.35, 1] }}
              style={{
                backgroundImage: `url(${envelopeBg})`,
                backgroundSize: '200% 100%',
                backgroundPosition: 'left center',
                boxShadow: '12px 0 36px rgba(10, 1, 4, 0.55)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#26050D]/45 via-transparent to-[#26050D]/30" />
              <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-[#E8CC82]/20 via-[#E8CC82]/65 to-[#E8CC82]/20" />
            </motion.div>

            {/* RIGHT SILK CURTAIN / EMBOSSED FLAP */}
            <motion.div
              className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
              initial={{ x: '0%' }}
              animate={{ x: stage === 'opening' ? '102%' : '0%' }}
              transition={{ duration: 1.15, delay: 0.32, ease: [0.65, 0, 0.35, 1] }}
              style={{
                backgroundImage: `url(${envelopeBg})`,
                backgroundSize: '200% 100%',
                backgroundPosition: 'right center',
                boxShadow: '-12px 0 36px rgba(10, 1, 4, 0.55)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-l from-[#26050D]/45 via-transparent to-[#26050D]/30" />
              <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-[#E8CC82]/20 via-[#E8CC82]/65 to-[#E8CC82]/20" />
            </motion.div>

            {/* TOP ENVELOPE TRIANGULAR FLAP (tip meets exact center 50%) */}
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-0 h-[50%]"
              initial={{ rotateX: 0 }}
              animate={{ rotateX: stage === 'opening' ? 170 : 0 }}
              transition={{ duration: 0.9, ease: [0.55, 0.05, 0.25, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
              }}
            >
              <div
                className="relative h-full w-full"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  backgroundImage: `url(${envelopeBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center top',
                  filter: 'drop-shadow(0 18px 24px rgba(12, 1, 5, 0.65))',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#2B0710]/30 via-transparent to-[#1B0309]/55" />
              </div>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <polyline
                  points="0,0 50,100 100,0"
                  fill="none"
                  stroke="url(#flapGold)"
                  strokeWidth="0.55"
                />
                <defs>
                  <linearGradient id="flapGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E8CC82" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#F5E2AA" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#A67C2E" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Sacred Header Text — positioned cleanly in wide upper V-flap with gold names, WEDS & clear date */}
            <motion.div
              className="pointer-events-none safe-top absolute inset-x-0 top-3.5 flex flex-col items-center px-10 text-center sm:top-5"
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: stage === 'opening' ? -18 : 0 }}
              transition={{ duration: 0.45 }}
            >
              {/* Wide, tall soft velvet darkening spanning from top edge past the date so ALL gold text glows crisply */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 left-1/2 h-[300px] w-[360px] -translate-x-1/2 sm:h-[330px] sm:w-[400px]"
                style={{
                  background:
                    'radial-gradient(ellipse 58% 60% at 50% 46%, rgba(16, 2, 6, 0.9) 0%, rgba(18, 2, 7, 0.72) 52%, rgba(18, 2, 7, 0) 82%)',
                }}
              />

              <span className="font-cinzel text-gold-shimmer relative text-[10px] font-semibold tracking-[0.34em] uppercase sm:text-[10.5px]">
                Wedding Invitation
              </span>

              <div className="relative mt-1.5 flex items-center gap-2">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E8CC82]/80" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CC82]" />
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E8CC82]/80" />
              </div>

              <div className="relative mt-1 flex flex-col items-center">
                <p className="font-handwriting text-gold-gradient text-[2.4rem] leading-[1.16] tracking-[0.02em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:text-[2.7rem]">
                  {WEDDING.groom}
                </p>

                <div className="my-0.5 flex items-center gap-2.5">
                  <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#E8CC82]/85" />
                  <span className="font-cinzel text-gold-shimmer text-[10px] font-semibold tracking-[0.32em] uppercase">
                    Weds
                  </span>
                  <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#E8CC82]/85" />
                </div>

                <p className="font-handwriting text-gold-gradient text-[2.4rem] leading-[1.16] tracking-[0.02em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:text-[2.7rem]">
                  {WEDDING.bride}
                </p>
              </div>

              {/* Clean compact date sitting high inside the wide V-flap with generous margin from both diagonal gold lines */}
              <div className="relative mt-1.5 flex flex-col items-center gap-1">
                <span className="h-px w-10 bg-gradient-to-r from-transparent via-[#E8CC82]/75 to-transparent" />
                <p className="font-cinzel text-gold-shimmer whitespace-nowrap text-[10.5px] font-semibold tracking-[0.2em] uppercase">
                  01 &middot; Feb &middot; 2027
                </p>
              </div>
            </motion.div>

            {/* Soft Floating Gold Dust & Twinkling Stars along both sides (fades out on open) */}
            {stage === 'sealed' && <EnvelopeGoldAtmosphere />}

            {/* CENTRAL 3D METALLIC GOLD WAX SEAL — EXACT CENTER (50%, 50%) */}
            <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <motion.button
                type="button"
                onClick={handleTapOpen}
                aria-label="Tap to open wedding invitation"
                className={`wax-seal relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border border-[#F5E2AA]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CC82] ${
                  stage === 'sealed' ? 'animate-seal-breathe' : ''
                }`}
                whileTap={{ scale: 0.92 }}
                animate={
                  stage === 'opening'
                    ? { scale: [1, 1.15, 0], opacity: [1, 1, 0], rotate: [0, -8, 18] }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="wax-seal-inner flex h-[86%] w-[86%] items-center justify-center rounded-full border border-[#785212]/45">
                  <WaxSealCrest className="h-[74px] w-[74px]" />
                </div>
                <span className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#FFF1C4]/30" />
              </motion.button>

              {stage === 'opening' && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0.9 }}
                  animate={{ scale: 3.2, opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-[#E8CC82]"
                />
              )}
            </div>

            {/* Bottom Prompt CTA — borderless editorial antique-gold style matching top header & date */}
            <motion.div
              className="safe-bottom pointer-events-none absolute inset-x-0 bottom-10 flex flex-col items-center px-8 text-center"
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: stage === 'opening' ? 16 : 0 }}
              transition={{ duration: 0.45 }}
            >
              {/* Invisible soft velvet vignette so gold lettering reads crisply over embossed roses */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-1/2 h-28 w-72 -translate-x-1/2"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 50%, rgba(22, 3, 8, 0.68) 0%, rgba(22, 3, 8, 0) 72%)',
                }}
              />

              <motion.button
                type="button"
                onClick={handleTapOpen}
                animate={{ opacity: [0.8, 1, 0.8], y: [0, -2.5, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-auto relative flex cursor-pointer flex-col items-center gap-2 focus:outline-none active:scale-95"
              >
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E8CC82]/80" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CC82]" />
                  <span className="font-cinzel text-gold-shimmer text-[11px] font-semibold tracking-[0.32em] uppercase">
                    Tap to Open
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CC82]" />
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E8CC82]/80" />
                </div>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
