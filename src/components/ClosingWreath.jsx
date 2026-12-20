import { motion } from 'framer-motion';
import wreathGold from '../assets/wreath-gold.jpg';
import { WEDDING } from '../data/weddingData';

export default function ClosingWreath() {
  return (
    <section className="relative flex min-h-[84svh] flex-col items-center justify-center overflow-hidden bg-[#2B0710] px-6 pt-32 pb-16 text-center text-[#FAF6F0]">
      {/* Silky multi-stop gradient dissolve from Ivory VenuesSection directly into Velvet Wine (#FAF6F0 → #2B0710) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-40"
        style={{
          background:
            'linear-gradient(to bottom, #FAF6F0 0%, #EFE2D5 14%, #D7B9B1 30%, #A16A73 48%, #682836 68%, #3F101B 86%, #2B0710 100%)',
        }}
      />

      {/* Subtle golden vignette glow behind wreath */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 56%, rgba(212, 171, 83, 0.16) 0%, rgba(43, 7, 16, 0) 58%)',
        }}
      />

      {/* Reference-2 Inspired Golden Floral Oval Wreath */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[340px] items-center justify-center"
      >
        <img
          src={wreathGold}
          alt="Golden floral oval wreath"
          className="h-auto w-full object-contain mix-blend-lighten select-none"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 72% at 50% 50%, #000 68%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 68% 72% at 50% 50%, #000 68%, transparent 100%)',
          }}
        />

        {/* Couple Names Centered Inside Wreath (generous box prevents script clipping) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
          <motion.p
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-gold-gradient text-[2.65rem] leading-[1.35] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[3rem]"
          >
            {WEDDING.groom}
          </motion.p>
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="font-serif-editorial -my-1 text-2xl italic text-[#E8CC82]/90"
          >
            &amp;
          </motion.span>
          <motion.p
            initial={{ opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="font-script text-gold-gradient text-[2.65rem] leading-[1.35] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[3rem]"
          >
            {WEDDING.bride}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.5 }}
            className="font-cinzel mt-3 text-[10px] tracking-[0.32em] text-[#E8CC82]/85"
          >
            {WEDDING.shortDate}
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="relative z-10 mt-6 max-w-[310px]"
      >
        <p className="font-serif-editorial text-[1.05rem] leading-relaxed italic text-[#F5E6C8]/90">
          {WEDDING.invocations.closingBlessing}
        </p>
        <p className="font-cinzel mt-5 text-[10px] tracking-[0.3em] uppercase text-[#E8CC82]/75">
          {WEDDING.hashtag}
        </p>
      </motion.div>
    </section>
  );
}
