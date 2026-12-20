import { motion } from 'framer-motion';
import { useWeddingImages } from '../context/ImagesContext';

/**
 * Reusable transparent watercolor floral corner sprays.
 * Mirror transforms live on the outer wrapper so Framer Motion scale/opacity never overrides flip angles!
 */
export default function FloralCorners({
  positions = ['top-left', 'top-right'],
  size = 'w-32 sm:w-36',
  opacity = 0.9,
}) {
  const { images } = useWeddingImages();
  const floralCorner = images['floral-corner'];
  const layout = {
    'top-left': { pos: 'top-0 left-0', flip: 'none', origin: 'top left' },
    'top-right': { pos: 'top-0 right-0', flip: 'scaleX(-1)', origin: 'top right' },
    'bottom-left': { pos: 'bottom-0 left-0', flip: 'scaleY(-1)', origin: 'bottom left' },
    'bottom-right': { pos: 'bottom-0 right-0', flip: 'scale(-1, -1)', origin: 'bottom right' },
  };

  return (
    <>
      {positions.map((pos, idx) => {
        const cfg = layout[pos];
        if (!cfg) return null;
        return (
          <div
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute z-10 select-none ${size} ${cfg.pos}`}
          >
            <div style={{ transform: cfg.flip, transformOrigin: 'center center' }}>
              <motion.img
                src={floralCorner}
                alt=""
                initial={{ opacity: 0, scale: 0.86 }}
                whileInView={{ opacity, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block h-auto w-full"
              />
            </div>
          </div>
        );
      })}
    </>
  );
}
