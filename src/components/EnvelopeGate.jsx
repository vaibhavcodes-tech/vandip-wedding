import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import templeDoors from '../assets/temple-doors.jpg';
import templeArch from '../assets/temple-arch.jpg';
import { WEDDING } from '../data/weddingData';

export default function EnvelopeGate({ isOpen, onOpen }) {
  const [stage, setStage] = useState('sealed'); // sealed -> opening -> done

  const handleTapOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    // Reveal main site right as the temple doors swing wide open
    setTimeout(() => {
      onOpen();
    }, 820);
    setTimeout(() => {
      setStage('done');
    }, 1850);
  };

  if (isOpen && stage === 'done') return null;

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="temple-door-gate"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#20040A]"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'opening' ? 0 : 1 }}
          transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ambient royal velvet backdrop for desktop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(212, 171, 83, 0.2) 0%, rgba(74, 14, 28, 0.65) 48%, rgba(18, 2, 6, 0.98) 100%)',
            }}
          />

          {/* Centered mobile-ratio 3D temple doorway */}
          <div
            className="relative h-[100dvh] w-full max-w-[460px] overflow-hidden shadow-[0_0_90px_rgba(0,0,0,0.85)]"
            style={{ perspective: '1600px' }}
          >
            {/* Sunlit Temple Archway Preview Behind the Opening Doors */}
            <div className="absolute inset-0">
              <img
                src={templeArch}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-center"
              />
              {/* Warm golden light beam bursting softly as doors part */}
              <motion.div
                initial={{ opacity: 0.15 }}
                animate={{ opacity: stage === 'opening' ? [0.25, 0.85, 0.1] : 0.15 }}
                transition={{ duration: 1.25, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(255, 246, 214, 0.85) 0%, rgba(232, 204, 130, 0.35) 42%, transparent 72%)',
                }}
              />
            </div>

            {/* LEFT ROYAL TEMPLE DOOR (swings outward from left hinge in 3D) */}
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: stage === 'opening' ? -108 : 0 }}
              transition={{ duration: 1.35, delay: 0.22, ease: [0.55, 0.05, 0.22, 1] }}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                backgroundImage: `url(${templeDoors})`,
                backgroundSize: '200% 100%',
                backgroundPosition: 'left center',
                boxShadow: 'inset -6px 0 18px rgba(0, 0, 0, 0.45)',
              }}
            >
              {/* Subtle vignette & center gold trim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A0308]/35 via-transparent to-[#1A0308]/25" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-[#E8CC82]/40 via-[#F5E2AA]/80 to-[#E8CC82]/40" />
            </motion.div>

            {/* RIGHT ROYAL TEMPLE DOOR (swings outward from right hinge in 3D) */}
            <motion.div
              className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: stage === 'opening' ? 108 : 0 }}
              transition={{ duration: 1.35, delay: 0.22, ease: [0.55, 0.05, 0.22, 1] }}
              style={{
                transformOrigin: 'right center',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                backgroundImage: `url(${templeDoors})`,
                backgroundSize: '200% 100%',
                backgroundPosition: 'right center',
                boxShadow: 'inset 6px 0 18px rgba(0, 0, 0, 0.45)',
              }}
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#1A0308]/35 via-transparent to-[#1A0308]/25" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-[#E8CC82]/40 via-[#F5E2AA]/80 to-[#E8CC82]/40" />
            </motion.div>

            {/* Top Royal Name Plaque (clean translucent velvet backing over ornate door carvings) */}
            <motion.div
              className="pointer-events-none safe-top absolute inset-x-0 top-5 flex flex-col items-center px-6 text-center"
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: stage === 'opening' ? -20 : 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex flex-col items-center rounded-2xl border border-[#E8CC82]/45 bg-[#2A060E]/82 px-6 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-sm">
                <span className="font-cinzel text-[9.5px] tracking-[0.34em] uppercase text-[#E8CC82]">
                  Wedding Invitation
                </span>
                <p className="font-script mt-0.5 p-0 text-[2rem] leading-[1.35] text-[#FBF2DD] sm:text-[2.25rem]">
                  {WEDDING.groom} &amp; {WEDDING.bride}
                </p>
                <span className="font-cinzel text-[10px] tracking-[0.26em] text-[#E8CC82]/85">
                  {WEDDING.shortDate}
                </span>
              </div>
            </motion.div>

            {/* CENTRAL 3D METALLIC GOLD WAX SEAL — EXACT CENTER (50%, 50%) */}
            <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <motion.button
                type="button"
                onClick={handleTapOpen}
                aria-label="Tap to open wedding invitation"
                className={`wax-seal relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border border-[#F5E2AA]/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CC82] ${
                  stage === 'sealed' ? 'animate-seal-breathe' : ''
                }`}
                whileTap={{ scale: 0.92 }}
                animate={
                  stage === 'opening'
                    ? { scale: [1, 1.18, 0], opacity: [1, 1, 0], rotate: [0, -6, 16] }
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
                <span className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#FFF1C4]/35" />
              </motion.button>

              {stage === 'opening' && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0.95 }}
                  animate={{ scale: 3.4, opacity: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  className="pointer-events-none absolute h-24 w-24 rounded-full border-2 border-[#E8CC82]"
                />
              )}
            </div>

            {/* Bottom Prompt CTA */}
            <motion.div
              className="safe-bottom pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center px-6 text-center"
              animate={{ opacity: stage === 'opening' ? 0 : 1, y: stage === 'opening' ? 16 : 0 }}
              transition={{ duration: 0.45 }}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-2 rounded-full border border-[#E8CC82]/55 bg-[#2A060E]/82 px-5 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E8CC82]" />
                <span className="font-cinzel text-[10.5px] font-medium tracking-[0.26em] uppercase text-[#F9EED1]">
                  Tap to Open Doors
                </span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
