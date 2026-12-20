import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroArch from '../assets/couple/hero-arch.jpg';
import floralCrown from '../assets/floral-crown.png';
import FloralCorners from './FloralCorners';
import { WEDDING } from '../data/weddingData';

function DiamondStar({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 text-[#C49A45] ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C12.6 7.5 16.5 11.4 24 12C16.5 12.6 12.6 16.5 12 24C11.4 16.5 7.5 12.6 0 12C7.5 11.4 11.4 7.5 12 0Z" />
    </svg>
  );
}

export default function CoupleReveal() {
  const archRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: archRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section className="relative -mt-6 flex flex-col items-center overflow-visible bg-gradient-to-b from-transparent via-[#FAF6F0]/80 to-[#FAF6F0] px-6 pt-12 pb-16 text-center">
      {/* Continuous blooming botanical garland bridging Slide 1 swan pond into Slide 2 smoothly */}
      <motion.img
        src={floralCrown}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 12, scale: 0.94 }}
        whileInView={{ opacity: 0.96, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 -mt-10 mb-5 w-[270px] select-none drop-shadow-[0_6px_16px_rgba(74,14,28,0.1)] sm:w-[300px]"
      />

      {/* Lush Burgundy, Ivory & Gold Floral Corner Vines blooming beneath */}
      <FloralCorners positions={['bottom-left', 'bottom-right']} size="w-28 sm:w-32" opacity="opacity-75" />
      {/* Editorial Header (slides in from opposite sides) */}
      <div className="flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[10px] tracking-[0.38em] uppercase text-[#967028]"
        >
          You&rsquo;re Cordially Invited
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-editorial mt-2 text-lg tracking-wide italic text-[#6E5255]"
        >
          to celebrate the wedding of
        </motion.p>
      </div>

      {/* Couple Names sliding in from LEFT & RIGHT */}
      <div className="relative my-6 flex w-full max-w-[340px] flex-col items-center justify-center py-4">
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.65, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-editorial pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9rem] leading-none font-light text-[#4A0E1C]/[0.07] select-none"
        >
          &amp;
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, x: -64 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-script relative self-start pl-3 text-[3.8rem] leading-[1.32] text-[#4A0E1C] sm:pl-5 sm:text-[4.3rem]"
        >
          {WEDDING.groom}
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, x: 64 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="font-script relative -mt-3 self-end pr-3 text-[3.8rem] leading-[1.32] text-[#4A0E1C] sm:pr-5 sm:text-[4.3rem]"
        >
          {WEDDING.bride}
        </motion.h1>
      </div>

      {/* Arch-Framed Couple Portrait with Scroll Parallax */}
      <div ref={archRef} className="relative mt-4 flex w-full max-w-[300px] items-center justify-center">
        {/* Decorative diamond stars flanking the arch */}
        <motion.div
          animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-3.5 top-1/2 z-20 -translate-y-1/2"
        >
          <DiamondStar />
        </motion.div>
        <motion.div
          animate={{ scale: [1.15, 0.85, 1.15], opacity: [0.95, 0.55, 0.95] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-3.5 top-1/2 z-20 -translate-y-1/2"
        >
          <DiamondStar />
        </motion.div>

        {/* Outer antique gold hairline arch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full rounded-t-[180px] rounded-b-[14px] border border-[#C49A45]/60 p-2.5 shadow-[0_18px_45px_rgba(74,14,28,0.16)]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[170px] rounded-b-[8px] bg-[#E9DDD0]">
            <motion.img
              src={heroArch}
              alt={`${WEDDING.groom} and ${WEDDING.bride} wedding portrait`}
              style={{ y: imageY, scale: 1.12 }}
              className="h-full w-full object-cover object-top"
            />
            {/* Soft warm vignette at bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2B0710]/35 to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Editorial Date Lockup Below Portrait (Ref 2 Style + left/right slide) */}
      <div className="mt-8 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="font-cinzel text-[10px] tracking-[0.34em] uppercase text-[#6E5255]"
        >
          In the Celebration of Their Union
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="font-cinzel mt-4 text-[12px] tracking-[0.3em] uppercase text-[#967028]"
        >
          February
        </motion.p>
        <div className="mt-1.5 flex items-center gap-4">
          <motion.span
            initial={{ opacity: 0, x: -38 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-cinzel border-y border-[#C49A45]/45 px-3 py-1 text-[11px] tracking-[0.22em] uppercase text-[#4A0E1C]"
          >
            Monday
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.65 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-5xl leading-none font-medium text-[#4A0E1C]"
          >
            01
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 38 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-cinzel border-y border-[#C49A45]/45 px-3 py-1 text-[11px] tracking-[0.22em] uppercase text-[#4A0E1C]"
          >
            11:00 AM
          </motion.span>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-cinzel mt-2 text-[13px] tracking-[0.32em] text-[#4A0E1C]"
        >
          2027
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-1.5 text-[11px] tracking-wider text-[#6E5255]"
        >
          {WEDDING.tithiNote}
        </motion.p>
      </div>
    </section>
  );
}
