import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import envelopeBg from '../assets/envelope-bg.jpg';
import templeArch from '../assets/temple-arch.jpg';
import WaxSealCrest from './WaxSealCrest';
import { WEDDING } from '../data/weddingData';

function GoldCornerFiligree({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none h-16 w-16 sm:h-[72px] sm:w-[72px] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="filigreeGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="48%" stopColor="#DFB657" />
          <stop offset="100%" stopColor="#A67A27" />
        </linearGradient>
      </defs>
      {/* L-frame outer & inner corner elbows */}
      <path d="M4,78 L4,14 Q4,4 14,4 L78,4" stroke="url(#filigreeGold)" strokeWidth="1.2" opacity="0.88" />
      <path d="M9,74 L9,18 Q9,9 18,9 L74,9" stroke="url(#filigreeGold)" strokeWidth="0.7" opacity="0.6" />
      {/* Intricate Rajasthani/Victorian corner scroll medallion */}
      <path
        d="M12,12 C24,12 30,22 22,28 C16,32 12,24 18,20 C26,14 40,14 52,9"
        stroke="url(#filigreeGold)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M12,12 C12,24 22,30 28,22 C32,16 24,12 20,18 C14,26 14,40 9,52"
        stroke="url(#filigreeGold)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Diagonal lotus finial pointing inward */}
      <path
        d="M13,13 Q26,18 32,32 Q18,26 13,13 Z"
        fill="#E8CC82"
        fillOpacity="0.24"
        stroke="url(#filigreeGold)"
        strokeWidth="0.9"
      />
      {/* Tiny corner diamond & pearl accents */}
      <polygon points="4,4 7,7 4,10 1,7" fill="#FFF0B8" />
      <circle cx="34" cy="34" r="1.6" fill="#F5DF9F" />
      <circle cx="58" cy="9" r="1.3" fill="#E8CC82" opacity="0.85" />
      <circle cx="9" cy="58" r="1.3" fill="#E8CC82" opacity="0.85" />
    </svg>
  );
}

function SideMidFlourish({ isRight = false }) {
  return (
    <svg
      viewBox="0 0 36 160"
      className={`pointer-events-none absolute top-1/2 z-[4] h-36 w-8 -translate-y-1/2 sm:h-40 sm:w-9 ${
        isRight ? 'right-1 -scale-x-100' : 'left-1'
      }`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="midGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8CC82" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#FFF0B8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E8CC82" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {/* Delicate vertical scrollwork flanking the wax seal */}
      <path d="M8,6 C20,34 20,58 10,80 C20,102 20,126 8,154" stroke="url(#midGold)" strokeWidth="1" />
      <path d="M12,48 C28,58 30,72 18,80 C30,88 28,102 12,112" stroke="url(#midGold)" strokeWidth="0.95" />
      <polygon points="18,74 24,80 18,86 12,80" fill="#E8CC82" fillOpacity="0.32" stroke="#FFF0B8" strokeWidth="0.9" />
      <circle cx="10" cy="36" r="1.4" fill="#F5DF9F" />
      <circle cx="10" cy="124" r="1.4" fill="#F5DF9F" />
    </svg>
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
              {/* Antique-gold double hairline vertical border + corner filigree (moves open with left flap) */}
              <div className="pointer-events-none absolute top-3 bottom-3 left-2.5 right-0 border-y border-l border-[#E8CC82]/55" />
              <div className="pointer-events-none absolute top-[18px] bottom-[18px] left-[16px] right-0 border-y border-l border-[#E8CC82]/28" />
              <GoldCornerFiligree className="absolute top-2 left-2" />
              <GoldCornerFiligree className="absolute bottom-2 left-2 -scale-y-100" />
              <SideMidFlourish />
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
              {/* Antique-gold double hairline vertical border + corner filigree (moves open with right flap) */}
              <div className="pointer-events-none absolute top-3 bottom-3 right-2.5 left-0 border-y border-r border-[#E8CC82]/55" />
              <div className="pointer-events-none absolute top-[18px] bottom-[18px] right-[16px] left-0 border-y border-r border-[#E8CC82]/28" />
              <GoldCornerFiligree className="absolute top-2 right-2 -scale-x-100" />
              <GoldCornerFiligree className="absolute right-2 bottom-2 -scale-x-100 -scale-y-100" />
              <SideMidFlourish isRight />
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
              {/* Soft invisible radial darkening behind text so gold letters glow richly over embossed roses */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-1/2 h-56 w-72 -translate-x-1/2"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 42%, rgba(22, 2, 8, 0.8) 0%, rgba(22, 2, 8, 0) 72%)',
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
