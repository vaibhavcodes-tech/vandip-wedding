import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import templeArch from '../assets/temple-arch.jpg';
import ganpatiImg from '../assets/ganpati.png';
import { WEDDING } from '../data/weddingData';

export default function GanpatiHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-8 pt-[18%] pb-36 text-center sm:aspect-[9/16] sm:min-h-[820px] sm:pt-[17%] sm:pb-44">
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
            'radial-gradient(ellipse 68% 52% at 50% 42%, rgba(252, 248, 240, 0.72) 0%, rgba(252, 248, 240, 0.28) 58%, transparent 85%)',
        }}
      />

      {/* Seamless misty fade blending the swan pond softly into the ivory linen section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-24 sm:h-28"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250, 246, 240, 0) 0%, rgba(250, 246, 240, 0.25) 38%, rgba(250, 246, 240, 0.78) 76%, #FAF6F0 100%)',
        }}
      />

      {/* Top Sacred Invocation — cleanly centered beneath the carved arch apex */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 flex max-w-[230px] flex-col items-center"
      >
        <span className="mb-2 h-1.5 w-1.5 rotate-45 bg-[#C49A45]" aria-hidden="true" />
        <p className="font-cinzel text-[10.5px] leading-relaxed font-semibold tracking-[0.18em] uppercase text-[#6D4B12] sm:text-[11.5px]">
          {WEDDING.invocations.topSacred[0]}
        </p>
        <div className="mt-1.5 h-px w-12 bg-gradient-to-r from-transparent via-[#C49A45] to-transparent" />
      </motion.div>

      {/* Center Lord Ganesha Transparent PNG Floating inside Temple Arch */}
      <div className="relative z-10 my-3 flex flex-col items-center">
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <div
            className="animate-pulse-halo pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(232, 204, 130, 0.5) 0%, rgba(196, 154, 69, 0.14) 52%, transparent 74%)',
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
          className="mt-2 flex items-center gap-2.5"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C49A45]" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#C49A45] bg-[#FAF6F0]" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C49A45]" />
        </motion.div>

        {/* Sacred Shloka Blessing (left/right slide-in) */}
        <div className="mt-3 max-w-[265px] sm:max-w-[285px]">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[1.08rem] leading-[1.52] font-semibold italic text-[#3F0B17] drop-shadow-[0_1px_8px_rgba(255,250,240,0.9)] sm:text-[1.15rem]"
          >
            &ldquo;{WEDDING.invocations.shloka}&rdquo;
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-[11px] leading-relaxed font-medium tracking-wide text-[#523639] drop-shadow-[0_1px_6px_rgba(255,250,240,0.9)] sm:text-[11.5px]"
          >
            {WEDDING.invocations.graceLine}
          </motion.p>
        </div>
      </div>

      {/* Gentle Scroll Indicator positioned cleanly above the swan pond */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.7 }}
        className="relative z-10 mt-2 flex flex-col items-center gap-1"
      >
        <span className="font-cinzel rounded-full bg-[#FAF6F0]/75 px-3 py-1 text-[9px] font-semibold tracking-[0.26em] uppercase text-[#6D4B12] backdrop-blur-[2px]">
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#7A5416]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
