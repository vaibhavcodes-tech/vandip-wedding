import { motion } from 'framer-motion';
import floralCorner from '../assets/floral-corner.png';

/**
 * Reusable transparent watercolor floral corner sprays (mirrored cleanly from floral-corner.png).
 */
export default function FloralCorners({
  positions = ['top-left', 'top-right'],
  size = 'w-32 sm:w-36',
  opacity = 'opacity-90',
}) {
  const map = {
    'top-left': 'top-0 left-0 origin-top-left',
    'top-right': 'top-0 right-0 -scale-x-100 origin-top-right',
    'bottom-left': 'bottom-0 left-0 -scale-y-100 origin-bottom-left',
    'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100 origin-bottom-right',
  };

  return (
    <>
      {positions.map((pos, idx) => {
        const isLeft = pos.includes('left');
        return (
          <motion.img
            key={pos}
            src={floralCorner}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 0.92, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.95, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none absolute z-10 select-none ${size} ${opacity} ${map[pos]} ${
              isLeft ? '' : ''
            }`}
          />
        );
      })}
    </>
  );
}
