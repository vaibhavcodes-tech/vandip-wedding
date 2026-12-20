import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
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

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#F8F1E7]/80 to-[#FAF6F0] py-16 text-center"
    >
      <FloralCorners positions={['top-right']} size="w-28 sm:w-32" opacity="opacity-70" />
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
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-1 text-[11px] tracking-wider text-[#6E5255]"
        >
          Swipe to view &bull; Tap to enlarge
        </motion.p>
      </div>

      {/* Mobile-First Snap-Scroll Swipe Carousel */}
      <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4">
        {PHOTOS.map((photo, idx) => (
          <motion.button
            key={photo.caption}
            type="button"
            onClick={() => openLightbox(idx)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
            className="group relative w-[78%] shrink-0 cursor-pointer snap-center overflow-hidden rounded-t-[140px] rounded-b-[16px] border border-[#C49A45]/45 bg-[#EAE0D2] p-1.5 text-left shadow-[0_12px_30px_rgba(74,14,28,0.12)] sm:w-[72%]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[132px] rounded-b-[10px]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#2B0710]/70 via-[#2B0710]/20 to-transparent p-4 pt-12">
                <span className="font-serif-editorial text-[1.05rem] italic text-[#FAF6F0]">
                  {photo.caption}
                </span>
                <Expand className="h-4 w-4 text-[#E8CC82]" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Fullscreen Touch-Friendly Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#180308]/95 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="safe-top absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/40 bg-[#4A0E1C]/80 text-[#FAF6F0]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-[420px]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={PHOTOS[activeIndex].src}
                alt={PHOTOS[activeIndex].alt}
                className="max-h-[76svh] w-full rounded-2xl border border-[#C49A45]/45 object-contain shadow-2xl"
              />
              <p className="font-serif-editorial mt-3 text-center text-lg italic text-[#F5E6C8]">
                {PHOTOS[activeIndex].caption}
              </p>

              <div className="mt-4 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/40 bg-[#4A0E1C]/80 text-[#FAF6F0]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="font-cinzel text-[11px] tracking-[0.28em] text-[#E8CC82]">
                  {activeIndex + 1} / {PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/40 bg-[#4A0E1C]/80 text-[#FAF6F0]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
