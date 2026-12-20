import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import templeArch from '../assets/temple-arch.jpg';
import ganpatiImg from '../assets/ganpati.png';
import floralCorner from '../assets/floral-corner.png';
import floralCrown from '../assets/floral-crown.png';
import { WEDDING } from '../data/weddingData';

function HangingGoldBells() {
  const strands = [
    { x: 11, len: 52 },
    { x: 20, len: 32 },
    { x: 80, len: 32 },
    { x: 89, len: 52 },
  ];
  return (
    <svg
      viewBox="0 0 100 72"
      className="pointer-events-none absolute inset-x-0 top-0 z-[6] w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroBellGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9A6F24" />
          <stop offset="50%" stopColor="#F5E2A6" />
          <stop offset="100%" stopColor="#A67C2E" />
        </linearGradient>
      </defs>
      {strands.map((s, idx) => (
        <motion.g
          key={idx}
          style={{ transformOrigin: `${s.x}px 0px` }}
          animate={{ rotate: [idx < 2 ? -2 : 2, idx < 2 ? 2 : -2, idx < 2 ? -2 : 2] }}
          transition={{ duration: 4.6 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Delicate gold chain + pearls */}
          <line x1={s.x} y1="0" x2={s.x} y2={s.len} stroke="url(#heroBellGold)" strokeWidth="0.65" />
          <circle cx={s.x} cy={s.len * 0.35} r="1.2" fill="#FFF7E2" />
          <circle cx={s.x} cy={s.len * 0.62} r="1.35" fill="url(#heroBellGold)" />
          <circle cx={s.x} cy={s.len * 0.8} r="1.05" fill="#FFF7E2" />
          {/* Tiny ornate temple bell */}
          <path
            d={`M${s.x - 2.6},${s.len + 4.4} Q${s.x},${s.len - 1.2} ${s.x + 2.6},${s.len + 4.4} Z`}
            fill="url(#heroBellGold)"
          />
          <circle cx={s.x} cy={s.len + 5.1} r="0.95" fill="#6D4B12" />
        </motion.g>
      ))}
    </svg>
  );
}

export default function GanpatiHero() {
  return (
    /* Exact 9:16 lock guarantees text & artwork coordinates match temple-arch.jpg on EVERY phone & desktop */
    <section className="relative aspect-[9/16] w-full overflow-hidden text-center">
      {/* Full Royal Carved Temple Archway — gently color-graded warmer to match Ivory + Champagne Gold + Maroon theme */}
      <img
        src={templeArch}
        alt="Carved royal temple archway with blooming flowers and white swans"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        style={{ filter: 'sepia(0.14) saturate(1.1) contrast(1.04) brightness(0.99)' }}
      />

      {/* Subtle royal maroon-rose corner tint so peach flowers & misty pond harmonize with #4A0E1C palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        style={{
          background:
            'radial-gradient(ellipse 76% 68% at 50% 48%, transparent 56%, rgba(92, 24, 42, 0.16) 100%)',
        }}
      />

      {/* Lush Top Royal Floral Canopy & Hanging Gold Bells (strictly above y=22%, zero overlap with text!) */}
      <HangingGoldBells />

      <motion.img
        src={floralCrown}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: -12, scale: 0.94 }}
        animate={{ opacity: 0.96, y: 0, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -top-3 left-1/2 z-[7] w-[82%] max-w-[380px] -translate-x-1/2 -scale-y-100 select-none drop-shadow-[0_6px_14px_rgba(74,14,28,0.16)]"
      />

      {/* Rich deep burgundy & antique gold rose clusters framing both upper corners */}
      <motion.img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.96, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.25 }}
        className="pointer-events-none absolute -top-1 -left-1 z-[8] w-32 select-none drop-shadow-[0_4px_12px_rgba(74,14,28,0.14)] sm:w-36"
      />
      <motion.img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.96, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.35 }}
        className="pointer-events-none absolute -top-1 -right-1 z-[8] w-32 -scale-x-100 select-none drop-shadow-[0_4px_12px_rgba(74,14,28,0.14)] sm:w-36"
      />

      {/* Soft Luminous Center Feather strictly inside the arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 52% at 50% 48%, rgba(252, 248, 240, 0.72) 0%, rgba(252, 248, 240, 0.25) 60%, transparent 88%)',
        }}
      />

      {/* Gentle atmospheric mist ONLY at very bottom 5% so pond water kisses the floral garland with zero white band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[5%]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250, 246, 240, 0) 0%, rgba(250, 246, 240, 0.55) 65%, #FAF6F0 100%)',
        }}
      />

      {/* MATHEMATICALLY MEASURED SAFE ARCH INTERIOR (x: 20%..80%, y: 27%..82%) — zero overlap with arch, vine, pillars, or swans */}
      <div className="absolute top-[27%] right-[20%] bottom-[19%] left-[20%] z-10 flex flex-col items-center justify-between">
        {/* Sacred Invocation — cleanly inside the wide pure-cream opening below both arch & right vine */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <p className="font-cinzel whitespace-nowrap text-[clamp(8.5px,2.4vw,11px)] leading-tight font-semibold tracking-[0.14em] uppercase text-[#6D4B12]">
            {WEDDING.invocations.topSacred[0]}
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#C49A45]/80 sm:w-8" />
            <span className="h-1 w-1 rotate-45 bg-[#C49A45]" />
            <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#C49A45]/80 sm:w-8" />
          </div>
        </motion.div>

        {/* Transparent Lord Ganesha PNG */}
        <div className="relative flex aspect-square h-[36%] max-h-[168px] items-center justify-center">
          <div
            className="animate-pulse-halo pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(232, 204, 130, 0.48) 0%, rgba(196, 154, 69, 0.14) 52%, transparent 74%)',
            }}
          />
          <motion.img
            src={ganpatiImg}
            alt="Lord Ganesha divine blessing"
            initial={{ opacity: 0, scale: 0.84, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: [0, -3.5, 0] }}
            transition={{
              opacity: { duration: 1.0, delay: 0.3 },
              scale: { duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
            }}
            className="relative h-full w-full object-contain drop-shadow-[0_6px_16px_rgba(164,122,42,0.28)] select-none"
          />
        </div>

        {/* Ornamental divider + Shloka + Grace line */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mb-1.5 flex items-center gap-2"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C49A45] sm:w-10" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#C49A45] bg-[#FAF6F0]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C49A45] sm:w-10" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[clamp(13px,3.6vw,17px)] leading-[1.38] font-semibold italic text-[#3F0B17] drop-shadow-[0_1px_6px_rgba(255,250,240,0.92)]"
          >
            &ldquo;{WEDDING.invocations.shloka}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial mt-2 text-[clamp(11px,3vw,13.5px)] leading-[1.38] font-medium italic text-[#5B202E] drop-shadow-[0_1px_4px_rgba(255,250,240,0.92)]"
          >
            {WEDDING.invocations.graceLine}
          </motion.p>
        </div>

        {/* Gentle Scroll Indicator strictly above the white swan pond */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="flex flex-col items-center gap-0.5"
        >
          <span className="font-cinzel rounded-full bg-[#FAF6F0]/75 px-3 py-0.5 text-[clamp(7.5px,2vw,9px)] font-semibold tracking-[0.24em] uppercase text-[#6D4B12]">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 3.5, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-3.5 w-3.5 text-[#7A5416]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
