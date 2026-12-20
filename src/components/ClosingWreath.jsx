import { motion } from 'framer-motion';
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

function VelvetCurtainSide({ side = 'left' }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: isLeft ? '26%' : '-26%', opacity: 0.94 }}
      whileInView={{ x: '0%', opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute inset-y-0 z-10 w-[40%] ${
        isLeft ? 'left-0 origin-left' : 'right-0 origin-right'
      }`}
    >
      {/* Multi-fold sculpted velvet parda drapery with beaded gold trim & hanging tassel */}
      <svg
        viewBox="0 0 210 820"
        preserveAspectRatio="none"
        className={`h-full w-full ${
          isLeft
            ? 'drop-shadow-[10px_0_24px_rgba(8,0,3,0.6)]'
            : '-scale-x-100 drop-shadow-[10px_0_24px_rgba(8,0,3,0.6)]'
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
        {/* Peak of Q(230,-56) from 56..56 is EXACTLY y=0 (zero dead strip above curve!) */}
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
        className="relative flex min-h-[92svh] flex-col items-center overflow-hidden bg-[#2B0710] text-center text-[#FAF6F0]"
        style={{ clipPath: 'url(#velvetArchClip)' }}
      >
        {/* Warm Chandelier Candlelight Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 46% at 50% 24%, rgba(232, 204, 130, 0.25) 0%, rgba(110, 26, 46, 0.28) 48%, transparent 80%)',
          }}
        />

        {/* Animated Left & Right Sculpted Velvet Parda Curtains (part smoothly open as you scroll in!) */}
        <VelvetCurtainSide side="left" />
        <VelvetCurtainSide side="right" />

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
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.95, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.0 }}
          className="pointer-events-none absolute bottom-0 left-0 z-20 w-36 -scale-y-100 select-none sm:w-44"
        />
        <motion.img
          src={floralCorner}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.95, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.0, delay: 0.1 }}
          className="pointer-events-none absolute right-0 bottom-0 z-20 w-36 -scale-x-100 -scale-y-100 select-none sm:w-44"
        />

        {/* Content Inside the Illuminated Palace Arch */}
        <div className="relative z-20 flex flex-1 flex-col items-center justify-between px-10 pt-4 pb-20">
          {/* Hanging Gold Crystal Chandelier descending straight down from the peak diamond */}
          <GoldChandelier />

          {/* Central Union Typography (Ref Video 1 inspiration, English-only & matching colors) */}
          <div className="my-4 flex flex-col items-center">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E8CC82]/75" />
              <span className="h-2 w-2 rotate-45 border border-[#E8CC82] bg-[#4A0E1C]" />
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E8CC82]/75" />
            </div>

            <motion.p
              initial={{ opacity: 0, x: -34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial text-[1.2rem] tracking-wide italic text-[#F5E6C8] sm:text-[1.32rem]"
            >
              Join us for the union
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: 34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial mt-0.5 text-[1.2rem] tracking-wide italic text-[#F5E6C8] sm:text-[1.32rem]"
            >
              of two souls
            </motion.p>

            {/* Couple Names in Luminous Antique Gold Script */}
            <div className="mt-5 flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-gold-gradient text-[2.95rem] leading-[1.35] sm:text-[3.3rem]"
              >
                {WEDDING.groom}
              </motion.p>
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.32 }}
                className="font-serif-editorial -my-2 text-2xl italic text-[#E8CC82]/90"
              >
                &amp;
              </motion.span>
              <motion.p
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-gold-gradient text-[2.95rem] leading-[1.35] sm:text-[3.3rem]"
              >
                {WEDDING.bride}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.52 }}
              className="font-cinzel mt-4 text-[10.5px] tracking-[0.32em] uppercase text-[#E8CC82]"
            >
              01 &middot; February &middot; 2027
            </motion.p>
          </div>

          {/* Closing Blessing & Hashtag */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-[270px]"
          >
            <p className="font-serif-editorial text-[0.98rem] leading-relaxed italic text-[#F5E6C8]/85">
              {WEDDING.invocations.closingBlessing}
            </p>
            <p className="font-cinzel mt-4 text-[9.5px] tracking-[0.3em] uppercase text-[#E8CC82]/75">
              {WEDDING.hashtag}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
