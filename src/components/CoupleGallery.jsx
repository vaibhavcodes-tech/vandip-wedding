import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import FloralCorners from './FloralCorners';
import heroArch from '../assets/couple/hero-arch.jpg';
import gallery1 from '../assets/couple/gallery-1.jpg';
import gallery2 from '../assets/couple/gallery-2.jpg';
import gallery3 from '../assets/couple/gallery-3.jpg';

const PHOTOS = [
  { src: gallery1, caption: 'Forever Begins Here', alt: 'Couple walking together in a heritage courtyard' },
  { src: gallery2, caption: 'Golden Evenings', alt: 'Couple smiling under warm fairy lights' },
  { src: gallery3, caption: 'Dandiya Nights', alt: 'Couple celebrating Dandiya Raas together' },
  { src: heroArch, caption: 'Two Hearts, One Promise', alt: 'Couple royal wedding portrait' },
];

export default function CoupleGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const openLightbox = (idx) => setActiveIndex(idx);
  const closeLightbox = () => setActiveIndex(null);
  const showPrev = () => setActiveIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
  const showNext = () => setActiveIndex((i) => (i + 1) % PHOTOS.length);

  // Close with Escape & navigate with Arrow keys on desktop
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      className="relative overflow-x-clip pt-16 pb-4 text-center"
    >
      <FloralCorners positions={['top-left', 'top-right']} size="w-28 sm:w-32" opacity={0.82} />
      <div className="px-6">
        <motion.p
          initial={{ opacity: 0, x: -38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[10px] tracking-[0.38em] uppercase text-[#967028]"
        >
          Moments of Joy
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-script mt-0 text-[2.65rem] leading-[1.38] text-[#4A0E1C]"
        >
          Our Gallery
        </motion.p>
      </div>

      {/* Mobile-First Snap-Scroll Swipe Carousel (pan-x pan-y allows one-finger vertical scroll on Android!) */}
      <div
        className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4"
        style={{ touchAction: 'pan-x pan-y', WebkitOverflowScrolling: 'touch' }}
      >
        {PHOTOS.map((photo, idx) => (
          <motion.button
            key={photo.caption}
            type="button"
            onClick={() => openLightbox(idx)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
            className="group relative w-[78%] shrink-0 cursor-pointer snap-center overflow-hidden rounded-t-[140px] rounded-b-[16px] border border-[#C49A45]/45 bg-[#EAE0D2] p-1.5 text-left sm:w-[72%]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[132px] rounded-b-[10px]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              {/* Soft subtle vintage vignette overlay along bottom so centered text pops cleanly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(30, 5, 11, 0.88) 0%, rgba(56, 12, 22, 0.54) 42%, rgba(74, 14, 28, 0.12) 76%, transparent 100%)',
                }}
              />
              {/* Subtle blinking warm gold pulse indicator suggesting tap-to-open */}
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.35 }}
                className="pointer-events-none absolute top-4 right-4 h-2 w-2 rounded-full bg-[#F7E09E] shadow-[0_0_10px_rgba(245,223,159,0.95)]"
              />
              <motion.div
                animate={{ opacity: [0.82, 1, 0.82] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.3 }}
                className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end px-4 pb-4 text-center"
              >
                <span className="mb-1.5 h-px w-8 bg-gradient-to-r from-transparent via-[#E8CC82]/85 to-transparent" />
                <span className="font-serif-editorial text-[1.1rem] tracking-wide italic text-[#FFF4DC] drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
                  {photo.caption}
                </span>
              </motion.div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Redesigned Luxury Editorial Lightbox — snug portrait frame, anchored close button & gold dot nav */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#140206]/92 p-5 backdrop-blur-lg"
            onClick={closeLightbox}
          >
            {/* Ambient warm maroon glow behind the photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(196, 154, 69, 0.14) 0%, rgba(74, 14, 28, 0.35) 38%, transparent 72%)',
              }}
            />

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full max-w-[360px] flex-col items-center sm:max-w-[380px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Snug Gold-Trimmed Portrait Frame (zero dark side bars!) */}
              <div className="relative aspect-[3/4] w-full max-h-[76svh] rounded-[24px] border border-[#E8CC82]/55 bg-[#2A060E] p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                {/* Close button anchored cleanly RIGHT on the card's top-right corner */}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F5DF9F]/65 bg-[#1E040A]/75 text-[#FFF4DC] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:bg-[#4A0E1C] active:scale-90"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Prev / Next arrows overlaid cleanly inside the left & right edges */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/50 bg-[#1E040A]/65 text-[#FFF4DC] backdrop-blur-md transition hover:bg-[#4A0E1C] active:scale-90"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/50 bg-[#1E040A]/65 text-[#FFF4DC] backdrop-blur-md transition hover:bg-[#4A0E1C] active:scale-90"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                  <motion.img
                    src={PHOTOS[activeIndex].src}
                    alt={PHOTOS[activeIndex].alt}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55) showNext();
                      else if (info.offset.x > 55) showPrev();
                    }}
                    className="h-full w-full cursor-grab object-cover object-top active:cursor-grabbing select-none"
                  />

                  {/* Soft vintage bottom gradient inside photo holding caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(24, 3, 8, 0.9) 0%, rgba(46, 8, 17, 0.45) 55%, transparent 100%)',
                    }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-4 text-center">
                    <span className="mb-1.5 h-px w-8 bg-gradient-to-r from-transparent via-[#E8CC82]/85 to-transparent" />
                    <p className="font-serif-editorial text-[1.2rem] tracking-wide italic text-[#FFF4DC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                      {PHOTOS[activeIndex].caption}
                    </p>
                  </div>
                </div>
              </div>

              {/* Minimal Antique-Gold Dot Pagination Below Photo */}
              <div className="mt-4 flex items-center justify-center gap-2.5">
                {PHOTOS.map((p, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={p.caption}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`cursor-pointer rounded-full transition-all duration-300 ${
                        isActive
                          ? 'h-2 w-6 bg-gradient-to-r from-[#C99B3D] via-[#FFF0B8] to-[#C99B3D]'
                          : 'h-2 w-2 bg-[#E8CC82]/40 hover:bg-[#E8CC82]/70'
                      }`}
                    />
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
