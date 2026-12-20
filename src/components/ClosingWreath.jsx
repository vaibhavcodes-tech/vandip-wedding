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

export default function ClosingWreath() {
  return (
    <section className="relative flex min-h-[92svh] flex-col items-center overflow-hidden bg-[#2B0710] text-center text-[#FAF6F0]">
      {/* OPTION 1: Seamless Curved Velvet Arch Divider — peak hits y=4px, flush into #2B0710 with zero gap */}
      <div className="relative z-30 -mt-px -mb-px w-full bg-[#FAF6F0] leading-none">
        <svg
          viewBox="0 0 460 60"
          preserveAspectRatio="none"
          className="block h-[54px] w-full sm:h-[60px]"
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
          {/* Peak of Q(230,-44) between 52..52 is y=(52-44)/2 = 4 */}
          <path d="M0,60 L0,52 Q230,-44 460,52 L460,60 Z" fill="#2B0710" />
          <path
            d="M0,52 Q230,-44 460,52"
            fill="none"
            stroke="url(#archGoldLine)"
            strokeWidth="1.7"
          />
        </svg>

        {/* Gold diamond locked EXACTLY on the arch curve peak (y=4/60 = 6.7%) */}
        <div
          aria-hidden="true"
          className="absolute top-[7%] left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#FFF0BD] bg-[#C49A45] shadow-[0_0_12px_rgba(232,204,130,0.9)]"
        />
      </div>

      {/* Inner Finale Stage — ALL curtains, arch lines & chandelier start cleanly INSIDE maroon (zero clipping line!) */}
      <div className="relative flex w-full flex-1 flex-col items-center overflow-hidden bg-[#2B0710]">
        {/* Warm Chandelier Candlelight Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 46% at 50% 22%, rgba(232, 204, 130, 0.22) 0%, rgba(110, 26, 46, 0.25) 45%, transparent 78%)',
          }}
        />

        {/* Draped Royal Maroon Silk Curtains anchored cleanly to left & right edges */}
        <svg
          viewBox="0 0 460 760"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="curtainLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1B0308" />
              <stop offset="35%" stopColor="#4A0E1C" />
              <stop offset="68%" stopColor="#631628" />
              <stop offset="100%" stopColor="#26050D" />
            </linearGradient>
            <linearGradient id="curtainRight" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#1B0308" />
              <stop offset="35%" stopColor="#4A0E1C" />
              <stop offset="68%" stopColor="#631628" />
              <stop offset="100%" stopColor="#26050D" />
            </linearGradient>
          </defs>

          {/* Left draped curtain swag descending gracefully from upper-left corner */}
          <path d="M0,0 L120,0 C102,96 68,175 0,240 Z" fill="url(#curtainLeft)" opacity="0.96" />
          <path d="M120,0 C102,96 68,175 0,240" fill="none" stroke="#E8CC82" strokeWidth="1.2" opacity="0.55" />
          <path d="M0,185 C62,255 58,440 0,700 L0,760 L38,760 C48,540 66,315 18,210 Z" fill="url(#curtainLeft)" opacity="0.88" />
          <path d="M0,185 C62,255 58,440 0,700" fill="none" stroke="#C49A45" strokeWidth="0.9" opacity="0.4" />

          {/* Right draped curtain swag descending gracefully from upper-right corner */}
          <path d="M460,0 L340,0 C358,96 392,175 460,240 Z" fill="url(#curtainRight)" opacity="0.96" />
          <path d="M340,0 C358,96 392,175 460,240" fill="none" stroke="#E8CC82" strokeWidth="1.2" opacity="0.55" />
          <path d="M460,185 C398,255 402,440 460,700 L460,760 L422,760 C412,540 394,315 442,210 Z" fill="url(#curtainRight)" opacity="0.88" />
          <path d="M460,185 C398,255 402,440 460,700" fill="none" stroke="#C49A45" strokeWidth="0.9" opacity="0.4" />
        </svg>

        {/* Delicate Inner Antique Gold Palace Arch Outline (fully unclipped inside maroon stage) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-6 bottom-8 z-0 rounded-t-[200px] border border-[#C49A45]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-8 bottom-10 z-0 rounded-t-[190px] border border-[#E8CC82]/18"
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
        <div className="relative z-20 flex flex-1 flex-col items-center justify-between px-10 pt-0 pb-20">
          {/* Hanging Gold Crystal Chandelier descending straight down cleanly */}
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
      </div>
    </section>
  );
}
