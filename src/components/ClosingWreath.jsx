import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import floralCorner from '../assets/floral-corner.png';
import { WEDDING } from '../data/weddingData';

function GoldChandelier() {
  return (
    <motion.svg
      viewBox="0 0 220 190"
      className="mx-auto w-40 origin-top drop-shadow-[0_6px_24px_rgba(232,204,130,0.45)] sm:w-44"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: [-1.2, 1.2, -1.2] }}
      transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="chandGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9E7326" />
          <stop offset="45%" stopColor="#F5E2A6" />
          <stop offset="75%" stopColor="#C49A45" />
          <stop offset="100%" stopColor="#855E19" />
        </linearGradient>
        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity="1" />
          <stop offset="40%" stopColor="#FFE599" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FFE599" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hanging chain & canopy */}
      <line x1="110" y1="0" x2="110" y2="46" stroke="url(#chandGold)" strokeWidth="2" />
      <circle cx="110" cy="48" r="5" fill="url(#chandGold)" />
      <path d="M100 56 Q110 42 120 56" stroke="url(#chandGold)" strokeWidth="1.6" fill="none" />

      {/* Central stem & crystal urn */}
      <line x1="110" y1="54" x2="110" y2="128" stroke="url(#chandGold)" strokeWidth="2.4" />
      <ellipse cx="110" cy="84" rx="10" ry="6" fill="url(#chandGold)" opacity="0.85" />
      <ellipse cx="110" cy="108" rx="13" ry="7" fill="url(#chandGold)" opacity="0.9" />
      <path d="M102 128 Q110 140 118 128" fill="url(#chandGold)" />

      {/* Ornate curved arms (outer left/right) */}
      <path d="M110 108 C80 118, 48 112, 34 86" stroke="url(#chandGold)" strokeWidth="2" fill="none" />
      <path d="M110 108 C140 118, 172 112, 186 86" stroke="url(#chandGold)" strokeWidth="2" fill="none" />
      {/* Inner left/right arms */}
      <path d="M110 104 C90 112, 72 108, 62 92" stroke="url(#chandGold)" strokeWidth="1.7" fill="none" />
      <path d="M110 104 C130 112, 148 108, 158 92" stroke="url(#chandGold)" strokeWidth="1.7" fill="none" />
      {/* Upper tiny scroll arms */}
      <path d="M110 82 C92 78, 76 74, 68 62" stroke="url(#chandGold)" strokeWidth="1.3" fill="none" />
      <path d="M110 82 C128 78, 144 74, 152 62" stroke="url(#chandGold)" strokeWidth="1.3" fill="none" />

      {/* Bobeche plates & glowing candles */}
      {[
        { x: 34, y: 84, s: 1 },
        { x: 62, y: 90, s: 0.9 },
        { x: 158, y: 90, s: 0.9 },
        { x: 186, y: 84, s: 1 },
        { x: 110, y: 74, s: 0.85 },
      ].map((c, i) => (
        <g key={i}>
          <ellipse cx={c.x} cy={c.y} rx={8 * c.s} ry={2.4 * c.s} fill="url(#chandGold)" />
          <rect
            x={c.x - 2.2 * c.s}
            y={c.y - 12 * c.s}
            width={4.4 * c.s}
            height={12 * c.s}
            rx="1"
            fill="#FFF7E2"
          />
          <circle cx={c.x} cy={c.y - 16 * c.s} r={10 * c.s} fill="url(#bulbGlow)" />
          <path
            d={`M${c.x} ${c.y - 21 * c.s} Q${c.x + 3 * c.s} ${c.y - 15 * c.s} ${c.x} ${c.y - 13 * c.s} Q${c.x - 3 * c.s} ${c.y - 15 * c.s} ${c.x} ${c.y - 21 * c.s}`}
            fill="#FFF7C4"
          />
        </g>
      ))}

      {/* Crystal bead swags */}
      <path
        d="M34 86 Q48 124 62 92 Q86 138 110 118 Q134 138 158 92 Q172 124 186 86"
        stroke="#F6E9C8"
        strokeWidth="1"
        strokeDasharray="2 3"
        opacity="0.85"
        fill="none"
      />
      <path
        d="M68 62 Q89 88 110 80 Q131 88 152 62"
        stroke="#F6E9C8"
        strokeWidth="0.9"
        strokeDasharray="1.8 2.8"
        opacity="0.75"
        fill="none"
      />

      {/* Hanging crystal teardrops */}
      {[
        { x: 34, y: 102, r: 3.2 },
        { x: 52, y: 118, r: 2.6 },
        { x: 74, y: 132, r: 3.0 },
        { x: 92, y: 144, r: 2.8 },
        { x: 110, y: 158, r: 5.2 },
        { x: 128, y: 144, r: 2.8 },
        { x: 146, y: 132, r: 3.0 },
        { x: 168, y: 118, r: 2.6 },
        { x: 186, y: 102, r: 3.2 },
      ].map((d, i) => (
        <g key={i}>
          <line
            x1={d.x}
            y1={d.y - 16}
            x2={d.x}
            y2={d.y - d.r}
            stroke="#F5E6C2"
            strokeWidth="0.7"
            opacity="0.7"
          />
          <motion.polygon
            points={`${d.x},${d.y - d.r} ${d.x + d.r * 0.7},${d.y} ${d.x},${d.y + d.r * 1.4} ${d.x - d.r * 0.7},${d.y}`}
            fill="#FFF7E2"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.4 + (i % 3) * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.18 }}
          />
        </g>
      ))}
    </motion.svg>
  );
}

function VelvetCurtainSide({ side = 'left', isOpen }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{
        x: isOpen ? '0%' : isLeft ? '66%' : '-66%',
        scaleX: isOpen ? 1 : 1.18,
      }}
      transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute inset-y-0 z-[25] w-[50%] ${
        isLeft ? 'left-0 origin-left' : 'right-0 origin-right'
      }`}
    >
      {/* Multi-fold sculpted velvet parda drapery with beaded gold trim & hanging tassel */}
      <svg
        viewBox="0 0 210 820"
        preserveAspectRatio="none"
        className={`h-full w-full ${
          isLeft
            ? 'drop-shadow-[10px_0_24px_rgba(8,0,3,0.65)]'
            : '-scale-x-100 drop-shadow-[10px_0_24px_rgba(8,0,3,0.65)]'
        }`}
      >
        <defs>
          <linearGradient id={`pardaBase-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1A0308" />
            <stop offset="28%" stopColor="#4A0E1C" />
            <stop offset="52%" stopColor="#6F1B30" />
            <stop offset="76%" stopColor="#3B0915" />
            <stop offset="100%" stopColor="#1F040A" />
          </linearGradient>
          <linearGradient id={`pardaFold-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2A060F" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#7C2238" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#23040C" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={`tasselGold-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9E7326" />
            <stop offset="50%" stopColor="#F5E2A6" />
            <stop offset="100%" stopColor="#A67C2E" />
          </linearGradient>
        </defs>

        {/* Back main curtain panel */}
        <path d="M0,0 L195,0 C172,150 112,265 44,365 C84,485 78,660 52,820 L0,820 Z" fill={`url(#pardaBase-${side})`} />

        {/* Draped fold #1 (upper billowing swag) */}
        <path d="M0,0 L158,0 C138,118 96,210 38,310 L0,335 Z" fill={`url(#pardaFold-${side})`} />
        <path d="M158,0 C138,118 96,210 38,310" stroke="#000" strokeOpacity="0.35" strokeWidth="5" fill="none" />

        {/* Draped fold #2 (deep middle pleat) */}
        <path d="M0,0 L118,0 C102,102 68,185 26,280 L0,295 Z" fill={`url(#pardaBase-${side})`} opacity="0.92" />
        <path d="M0,0 L74,0 C66,85 42,165 14,250 L0,262 Z" fill={`url(#pardaFold-${side})`} opacity="0.82" />

        {/* Lower flowing vertical pleats below tieback */}
        <path d="M0,330 C32,350 42,360 44,365 C74,495 66,665 36,820 L0,820 Z" fill={`url(#pardaFold-${side})`} />
        <path d="M0,340 C26,358 34,365 34,368 C52,510 42,670 18,820 L0,820 Z" fill={`url(#pardaBase-${side})`} opacity="0.9" />

        {/* Beaded antique-gold braided inner trim along entire parda edge */}
        <path
          d="M195,0 C172,150 112,265 44,365 C84,485 78,660 52,820"
          fill="none"
          stroke={`url(#tasselGold-${side})`}
          strokeWidth="2.4"
        />
        <path
          d="M190,0 C167,148 108,262 40,362 C79,482 73,658 47,820"
          fill="none"
          stroke="#FFF1C4"
          strokeWidth="1"
          strokeDasharray="2 5"
          opacity="0.8"
        />

        {/* Golden cord tieback + hanging silk tassel */}
        <path d="M0,342 Q26,360 46,362" stroke={`url(#tasselGold-${side})`} strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="44" cy="364" r="6" fill={`url(#tasselGold-${side})`} />
        <line x1="44" y1="368" x2="44" y2="394" stroke={`url(#tasselGold-${side})`} strokeWidth="2.4" />
        <path d="M36,416 Q44,392 52,416 Z" fill={`url(#tasselGold-${side})`} />
        <path d="M34,416 L54,416 L56,456 Q44,462 32,456 Z" fill="#C49A45" opacity="0.9" />
      </svg>
    </motion.div>
  );
}

export default function ClosingWreath() {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [ripples, setRipples] = useState([]);

  const spawnRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 900);
  };

  const handleCurtainTap = (e) => {
    spawnRipple(e);
    if (!curtainsOpen) {
      setCurtainsOpen(true);
    }
  };

  return (
    /* Outer wrapper stays transparent so textured .paper-ivory shows right up to the curved gold arch with ZERO border or strip! */
    <div className="relative z-20 -mt-px w-full overflow-visible">
      {/* Curved gold hairline + peak diamond locked to exact 6.4% clipPath height on every phone size */}
      <svg
        viewBox="0 0 460 56"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-30 block h-[6.4%] w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="archGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7326" stopOpacity="0.45" />
            <stop offset="30%" stopColor="#E8CC82" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFF0BD" stopOpacity="1" />
            <stop offset="70%" stopColor="#E8CC82" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#9E7326" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          d="M0,56 Q230,-56 460,56"
          fill="none"
          stroke="url(#archGoldLine)"
          strokeWidth="1.8"
        />
      </svg>

      {/* Peak gold diamond floating unclipped cleanly on the arch apex */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 z-40 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#FFF0BD] bg-[#C49A45] shadow-[0_0_12px_rgba(232,204,130,0.9)]"
      />

      {/* Hidden reusable curved top mask — clips maroon background directly without drawing ANY white box over .paper-ivory */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="velvetArchClip" clipPathUnits="objectBoundingBox">
            <path d="M0,0.064 Q0.5,-0.064 1,0.064 L1,1 L0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <section
        onClick={!curtainsOpen ? handleCurtainTap : spawnRipple}
        className={`relative flex min-h-[92svh] flex-col items-center overflow-hidden bg-[#2B0710] text-center text-[#FAF6F0] ${
          !curtainsOpen ? 'cursor-pointer' : ''
        }`}
        style={{ clipPath: 'url(#velvetArchClip)' }}
      >
        {/* Golden Touch Ripple Sparks wherever user taps */}
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.9 }}
              animate={{ scale: 3.8, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="pointer-events-none absolute z-40 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F5E2AA] bg-[#E8CC82]/20"
              style={{ left: r.x, top: r.y }}
            />
          ))}
        </AnimatePresence>

        {/* Warm Chandelier Candlelight Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 46% at 50% 24%, rgba(232, 204, 130, 0.25) 0%, rgba(110, 26, 46, 0.28) 48%, transparent 80%)',
          }}
        />

        {/* Animated Closed → Open Velvet Parda Solid Backing (hides content completely until tapped!) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: curtainsOpen ? 0 : 1 }}
          transition={{ duration: 0.75, delay: curtainsOpen ? 0.15 : 0.4 }}
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'linear-gradient(90deg, #1E0309 0%, #4A0E1C 25%, #65182B 49%, #23040B 50%, #65182B 51%, #4A0E1C 75%, #1E0309 100%)',
          }}
        />

        {/* Animated Left & Right Sculpted Velvet Parda Curtains (tap to glide open!) */}
        <VelvetCurtainSide side="left" isOpen={curtainsOpen} />
        <VelvetCurtainSide side="right" isOpen={curtainsOpen} />

        {/* Closed Parda Blinking Gold V & H Seal ONLY (no text prompt) */}
        <AnimatePresence>
          {!curtainsOpen && (
            <motion.div
              key="parda-prompt"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            >
              <motion.div
                whileTap={{ scale: 0.92 }}
                className="wax-seal animate-seal-breathe flex h-24 w-24 items-center justify-center rounded-full border border-[#FFF0BD]/75"
              >
                <div className="wax-seal-inner flex h-[84%] w-[84%] items-center justify-center rounded-full border border-[#785212]/45">
                  <span className="font-cinzel flex items-center justify-center gap-0.5 text-[1.1rem] leading-none font-semibold tracking-[0.06em] text-[#4A2D06] drop-shadow-[0_1px_0_rgba(255,244,204,0.65)]">
                    <span>V</span>
                    <span className="font-serif-editorial text-[1rem] italic font-normal opacity-90">
                      &amp;
                    </span>
                    <span>H</span>
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Replay / Close Curtains button once opened */}
        <AnimatePresence>
          {curtainsOpen && (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                spawnRipple(e);
                setCurtainsOpen(false);
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 0.85, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              whileTap={{ scale: 0.9 }}
              title="Close curtains"
              aria-label="Close curtains"
              className="absolute top-12 right-5 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/45 bg-[#2B0710]/70 text-[#F5DF9F] backdrop-blur-sm transition hover:bg-[#4A0E1C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Animated Left & Right Sculpted Velvet Parda Curtains (tap to glide open!) */}
        <VelvetCurtainSide side="left" isOpen={curtainsOpen} />
        <VelvetCurtainSide side="right" isOpen={curtainsOpen} />

        {/* Closed Parda Blinking Gold V & H Seal ONLY (no text prompt) */}
        <AnimatePresence>
          {!curtainsOpen && (
            <motion.div
              key="parda-prompt"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            >
              <motion.div
                whileTap={{ scale: 0.92 }}
                className="wax-seal animate-seal-breathe flex h-24 w-24 items-center justify-center rounded-full border border-[#FFF0BD]/75"
              >
                <div className="wax-seal-inner flex h-[84%] w-[84%] items-center justify-center rounded-full border border-[#785212]/45">
                  <span className="font-cinzel flex items-center justify-center gap-0.5 text-[1.1rem] leading-none font-semibold tracking-[0.06em] text-[#4A2D06] drop-shadow-[0_1px_0_rgba(255,244,204,0.65)]">
                    <span>V</span>
                    <span className="font-serif-editorial text-[1rem] italic font-normal opacity-90">
                      &amp;
                    </span>
                    <span>H</span>
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Replay / Close Curtains button once opened */}
        <AnimatePresence>
          {curtainsOpen && (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                spawnRipple(e);
                setCurtainsOpen(false);
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 0.85, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              whileTap={{ scale: 0.9 }}
              title="Close curtains"
              aria-label="Close curtains"
              className="absolute top-12 right-5 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/45 bg-[#2B0710]/70 text-[#F5DF9F] backdrop-blur-sm transition hover:bg-[#4A0E1C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Subtle Inner Antique Gold Palace Arch Outline (starts inside curtains, below arch cap) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-14 bottom-8 z-0 rounded-t-[200px] border border-[#C49A45]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-16 bottom-10 z-0 rounded-t-[190px] border border-[#E8CC82]/18"
        />

        {/* Blooming Burgundy, Ivory & Gold Floral Clusters Framing the Lower Arch */}
        <motion.img
          src={floralCorner}
          alt=""
          aria-hidden="true"
          animate={{ opacity: curtainsOpen ? 0.95 : 0, scale: curtainsOpen ? 1 : 0.9 }}
          transition={{ duration: 0.9, delay: curtainsOpen ? 0.45 : 0 }}
          className="pointer-events-none absolute bottom-0 left-0 z-20 w-36 -scale-y-100 select-none sm:w-44"
        />
        <motion.img
          src={floralCorner}
          alt=""
          aria-hidden="true"
          animate={{ opacity: curtainsOpen ? 0.95 : 0, scale: curtainsOpen ? 1 : 0.9 }}
          transition={{ duration: 0.9, delay: curtainsOpen ? 0.52 : 0 }}
          className="pointer-events-none absolute right-0 bottom-0 z-20 w-36 -scale-x-100 -scale-y-100 select-none sm:w-44"
        />

        {/* Content Inside the Illuminated Palace Arch (reveals cleanly as curtains part!) */}
        <motion.div
          animate={{ opacity: curtainsOpen ? 1 : 0, scale: curtainsOpen ? 1 : 0.96 }}
          transition={{ duration: 0.9, delay: curtainsOpen ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-[15] flex flex-1 flex-col items-center justify-between px-10 pt-4 pb-20"
        >
          {/* Hanging Gold Crystal Chandelier descending straight down from the peak diamond */}
          <GoldChandelier />

          {/* Central Union Typography */}
          <div className="my-4 flex flex-col items-center">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E8CC82]/75" />
              <span className="h-2 w-2 rotate-45 border border-[#E8CC82] bg-[#4A0E1C]" />
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E8CC82]/75" />
            </div>

            <motion.p
              animate={{ opacity: curtainsOpen ? 1 : 0, x: curtainsOpen ? 0 : -34 }}
              transition={{ duration: 0.85, delay: curtainsOpen ? 0.5 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial text-[1.2rem] tracking-wide italic text-[#F5E6C8] sm:text-[1.32rem]"
            >
              Join us for the union
            </motion.p>
            <motion.p
              animate={{ opacity: curtainsOpen ? 1 : 0, x: curtainsOpen ? 0 : 34 }}
              transition={{ duration: 0.85, delay: curtainsOpen ? 0.62 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial mt-0.5 text-[1.2rem] tracking-wide italic text-[#F5E6C8] sm:text-[1.32rem]"
            >
              of two souls
            </motion.p>

            {/* Couple Names in Luminous Antique Gold Script */}
            <div className="mt-5 flex flex-col items-center">
              <motion.p
                animate={{ opacity: curtainsOpen ? 1 : 0, x: curtainsOpen ? 0 : -40 }}
                transition={{ duration: 0.9, delay: curtainsOpen ? 0.72 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-gold-gradient text-[2.95rem] leading-[1.35] sm:text-[3.3rem]"
              >
                {WEDDING.groom}
              </motion.p>
              <motion.span
                animate={{ opacity: curtainsOpen ? 1 : 0, scale: curtainsOpen ? 1 : 0.6 }}
                transition={{ duration: 0.7, delay: curtainsOpen ? 0.82 : 0 }}
                className="font-serif-editorial -my-2 text-2xl italic text-[#E8CC82]/90"
              >
                &amp;
              </motion.span>
              <motion.p
                animate={{ opacity: curtainsOpen ? 1 : 0, x: curtainsOpen ? 0 : 40 }}
                transition={{ duration: 0.9, delay: curtainsOpen ? 0.9 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-gold-gradient text-[2.95rem] leading-[1.35] sm:text-[3.3rem]"
              >
                {WEDDING.bride}
              </motion.p>
            </div>

            <motion.p
              animate={{ opacity: curtainsOpen ? 1 : 0, y: curtainsOpen ? 0 : 12 }}
              transition={{ duration: 0.75, delay: curtainsOpen ? 1.02 : 0 }}
              className="font-cinzel mt-4 text-[10.5px] tracking-[0.32em] uppercase text-[#E8CC82]"
            >
              01 &middot; February &middot; 2027
            </motion.p>
          </div>

          {/* Closing Blessing & Hashtag */}
          <motion.div
            animate={{ opacity: curtainsOpen ? 1 : 0, y: curtainsOpen ? 0 : 14 }}
            transition={{ duration: 0.8, delay: curtainsOpen ? 0.9 : 0 }}
            className="max-w-[270px]"
          >
            <p className="font-serif-editorial text-[0.98rem] leading-relaxed italic text-[#F5E6C8]/85">
              {WEDDING.invocations.closingBlessing}
            </p>
            <p className="font-cinzel mt-4 text-[9.5px] tracking-[0.3em] uppercase text-[#E8CC82]/75">
              {WEDDING.hashtag}
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
