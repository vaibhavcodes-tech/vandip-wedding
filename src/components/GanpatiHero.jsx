import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import templeArch from '../assets/temple-arch.jpg';
import ganpatiImg from '../assets/ganpati.png';
import { WEDDING } from '../data/weddingData';

export default function GanpatiHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-10 pt-[28%] pb-32 text-center sm:aspect-[9/16] sm:min-h-[820px] sm:pt-[24%] sm:pb-36">
      {/* Full Royal Carved Temple Archway — object-bottom keeps full swans & water reflections intact */}
      <img
        src={templeArch}
        alt="Carved royal temple archway with blooming flowers and white swans"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom select-none"
      />

      {/* Soft Luminous Center Feather so Lord Ganesha & Blessing Stay Ultra-Crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 46%, rgba(252, 248, 240, 0.78) 0%, rgba(252, 248, 240, 0.34) 58%, transparent 86%)',
        }}
      />

      {/* Seamless multi-stop atmospheric blend at bottom (melts pond + pillar bases into ivory Slide 2 without hiding swans) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-20 sm:h-24"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250, 246, 240, 0) 0%, rgba(250, 246, 240, 0.28) 38%, rgba(250, 246, 240, 0.76) 72%, #FAF6F0 100%)',
        }}
      />
      {/* Extra soft fade only at outer left & right corners below pillar bases */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 10%, transparent 45%, rgba(250, 246, 240, 0.85) 100%)',
        }}
      />

      {/* Grouped Center Content — keeps SHREE GANESHAYA NAMAH locked right above Ganesha on every phone size */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Top Sacred Invocation — guaranteed clear of the scalloped arch edge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="mb-3 flex max-w-[230px] flex-col items-center"
        >
          <p className="font-cinzel text-[10px] leading-snug font-semibold tracking-[0.16em] uppercase text-[#6D4B12] sm:text-[11px]">
            {WEDDING.invocations.topSacred[0]}
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C49A45]/80" />
            <span className="h-1 w-1 rotate-45 bg-[#C49A45]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C49A45]/80" />
          </div>
        </motion.div>

        {/* Lord Ganesha Transparent PNG Floating inside Temple Arch */}
        <div className="relative flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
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
            initial={{ opacity: 0, scale: 0.84, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
            transition={{
              opacity: { duration: 1.0, delay: 0.3 },
              scale: { duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
            }}
            className="relative h-full w-full object-contain drop-shadow-[0_6px_18px_rgba(164,122,42,0.28)] select-none"
          />
        </div>

        {/* Ornamental divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-2.5 flex items-center gap-2.5"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C49A45]" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#C49A45] bg-[#FAF6F0]" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C49A45]" />
        </motion.div>

        {/* Sacred Shloka Blessing (left/right slide-in) */}
        <div className="mt-3 max-w-[260px] sm:max-w-[278px]">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[1.03rem] leading-[1.48] font-semibold italic text-[#3F0B17] drop-shadow-[0_1px_8px_rgba(255,250,240,0.9)] sm:text-[1.1rem]"
          >
            &ldquo;{WEDDING.invocations.shloka}&rdquo;
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-[10.5px] leading-relaxed font-medium tracking-wide text-[#523639] drop-shadow-[0_1px_6px_rgba(255,250,240,0.9)] sm:text-[11px]"
          >
            {WEDDING.invocations.graceLine}
          </motion.p>
        </div>

        {/* Gentle Scroll Indicator positioned cleanly above the swan pond */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="mt-6 flex flex-col items-center gap-0.5"
        >
          <span className="font-cinzel rounded-full bg-[#FAF6F0]/75 px-3 py-0.5 text-[8.5px] font-semibold tracking-[0.26em] uppercase text-[#6D4B12] backdrop-blur-[2px]">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-3.5 w-3.5 text-[#7A5416]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
