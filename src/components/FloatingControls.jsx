import { motion, useScroll, useSpring } from 'framer-motion';
import { Volume2, VolumeX, ArrowUp } from 'lucide-react';

export default function FloatingControls({ musicPlaying, musicAvailable, onToggleMusic }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Antique Gold Scroll Progress Line */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="bg-gold-foil fixed inset-x-0 top-0 z-40 h-[3px]"
      />

      {/* Minimal Floating Mobile Action Pills */}
      <div className="safe-bottom fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6">
        {musicAvailable && (
          <motion.button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicPlaying ? 'Mute background music' : 'Play background music'}
            whileTap={{ scale: 0.9 }}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8CC82]/55 bg-[#4A0E1C]/90 text-[#F7E7BD] shadow-[0_8px_22px_rgba(20,2,6,0.45)] backdrop-blur-md transition hover:bg-[#5E1425]"
          >
            {musicPlaying ? (
              <Volume2 className="h-4 w-4 animate-pulse" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-80" />
            )}
          </motion.button>
        )}

        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          whileTap={{ scale: 0.9 }}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#FAF6F0]/90 text-[#4A0E1C] shadow-[0_6px_18px_rgba(20,2,6,0.22)] backdrop-blur-md transition hover:bg-white"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      </div>
    </>
  );
}
