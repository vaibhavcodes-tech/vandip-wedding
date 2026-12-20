import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import envelopeBg from '../assets/envelope-bg.jpg';
import templeArch from '../assets/temple-arch.jpg';
import { WEDDING } from '../data/weddingData';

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

            {/* Sacred Header Text — inverted-triangle layout shaped to fit the V-flap naturally */}
            <motion.div
              className="pointer-events-none safe-top absolute inset-x-0 top-6 flex flex-col items-center px-10 text-center"
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: stage === 'opening' ? -18 : 0 }}
              transition={{ duration: 0.45 }}
            >
              {/* Soft invisible radial darkening behind text so letters read sharply over embossed roses */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-1/2 h-56 w-72 -translate-x-1/2"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 42%, rgba(28, 4, 10, 0.58) 0%, rgba(28, 4, 10, 0) 70%)',
                }}
              />

              <span className="font-cinzel relative text-[10px] font-medium tracking-[0.38em] uppercase text-[#F2D992] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
                Wedding Invitation
              </span>

              <div className="relative mt-2.5 flex items-center gap-2.5">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E8CC82]/80" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CC82]" />
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E8CC82]/80" />
              </div>

              <div className="relative mt-2 flex flex-col items-center">
                <p className="font-script px-2 py-0.5 text-[2.2rem] leading-[1.24] text-[#FFF6E5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:text-[2.4rem]">
                  {WEDDING.groom}
                </p>
                <span className="font-serif-editorial -my-2 text-[1.15rem] italic text-[#E8CC82] drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
                  &amp;
                </span>
                <p className="font-script px-2 py-0.5 text-[2.2rem] leading-[1.24] text-[#FFF6E5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:text-[2.4rem]">
                  {WEDDING.bride}
                </p>
              </div>

              {/* Clean borderless editorial date (no boxy dark pill, fits neatly inside V-flap) */}
              <div className="relative mt-2.5 flex flex-col items-center gap-1">
                <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#E8CC82]/75 to-transparent" />
                <p className="font-cinzel text-[9.5px] font-medium tracking-[0.3em] uppercase text-[#F5DF9F] drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
                  01 &middot; Feb &middot; 2027
                </p>
                <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#E8CC82]/75 to-transparent" />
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
                <div className="wax-seal-inner flex h-[84%] w-[84%] items-center justify-center rounded-full border border-[#785212]/45">
                  <span className="font-cinzel flex items-center justify-center gap-0.5 text-[1.15rem] leading-none font-semibold tracking-[0.06em] text-[#4A2D06] drop-shadow-[0_1px_0_rgba(255,244,204,0.65)]">
                    <span>V</span>
                    <span className="font-serif-editorial text-[1.05rem] italic font-normal opacity-90">
                      &amp;
                    </span>
                    <span>H</span>
                  </span>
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
                  <span className="font-cinzel text-[11px] font-medium tracking-[0.34em] uppercase text-[#F5DF9F] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                    Tap to Open
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CC82]" />
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E8CC82]/80" />
                </div>
                <span className="font-serif-editorial text-[13px] tracking-wide italic text-[#F8EBCE]/85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                  Tap the wax seal above
                </span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
