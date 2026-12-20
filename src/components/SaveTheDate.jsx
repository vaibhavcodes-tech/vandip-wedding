import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWeddingImages } from '../context/ImagesContext';
import FloralCorners from './FloralCorners';
import { WEDDING } from '../data/weddingData';

// February 2027 starts on Monday (index 1 if Sunday=0)
const DAYS_OF_WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const FEB_2027_CELLS = [null, ...Array.from({ length: 28 }, (_, i) => i + 1)];

function computeTimeLeft() {
  const target = new Date(WEDDING.weddingDateISO).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function SaveTheDate() {
  const { images } = useWeddingImages();
  const envelopeBg = images['envelope-bg'];
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const stats = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Mins', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Secs', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section className="relative overflow-x-clip px-6 pt-20 pb-16 text-center">
      {/* Mirrored top-left & top-right corner floral sprays matching Our Gallery */}
      <FloralCorners positions={['top-left', 'top-right']} size="w-28 sm:w-32" opacity={0.82} />

      {/* Single Seamless Royal Maroon Velvet Arch Card with 24k Gold Foil (zero seam!) */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[356px] rounded-t-[180px] rounded-b-[26px] border border-[#E8CC82]/65 bg-gradient-to-b from-[#541122] via-[#3E0A17] to-[#29060E] px-6 pt-16 pb-8 text-[#FAF6F0] shadow-[0_20px_50px_rgba(43,7,16,0.32)]"
      >
        {/* Subtle 24k gold-foiled embossed rose texture matching the opening envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[180px] rounded-b-[26px]"
        >
          <img
            src={envelopeBg}
            alt=""
            className="h-full w-full object-cover opacity-[0.22] mix-blend-lighten select-none"
          />
          {/* Deep soft radial darkening in center so every date & number pops effortlessly */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 84% 72% at 50% 48%, rgba(43, 7, 16, 0.58) 0%, rgba(43, 7, 16, 0.35) 68%, rgba(25, 3, 9, 0.65) 100%)',
            }}
          />
        </div>

        {/* Fine inner double-arch antique-gold hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-t-[172px] rounded-b-[20px] border border-[#E8CC82]/30"
        />

        {/* Subtle glowing gold diamond crest at the arch apex */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#FFF2C6] bg-[#C49A45] shadow-[0_0_12px_rgba(232,204,130,0.85)]"
        />

        {/* Title Header */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-handwriting text-gold-gradient text-[2.65rem] leading-[1.22] tracking-[0.02em] sm:text-[2.85rem]"
          >
            Save the Date
          </motion.p>

          <div className="mt-1 flex items-center gap-2.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E8CC82]/80" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CC82]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E8CC82]/80" />
          </div>

          <motion.p
            initial={{ opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-cinzel text-gold-shimmer mt-2.5 text-[12px] font-semibold tracking-[0.28em] uppercase"
          >
            February 2027
          </motion.p>
        </div>

        {/* Calendar Grid */}
        <div className="relative z-10 mt-6 grid grid-cols-7 gap-y-2 text-center">
          {DAYS_OF_WEEK.map((d) => (
            <div
              key={d}
              className="font-cinzel text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#E8CC82]"
            >
              {d}
            </div>
          ))}

          {FEB_2027_CELLS.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} />;
            const isWeddingDay = day === 1;
            return (
              <div key={day} className="relative flex h-9 items-center justify-center">
                {isWeddingDay ? (
                  <div className="relative flex h-9 w-9 items-center justify-center">
                    <Heart className="animate-heart-beat absolute h-9 w-9 fill-[#E8CC82] text-[#FFF2C6] drop-shadow-[0_0_12px_rgba(232,204,130,0.75)]" />
                    <span className="relative z-10 text-[12px] font-bold text-[#3B0814]">
                      {day}
                    </span>
                  </div>
                ) : (
                  <span className="font-serif-editorial text-[15.5px] font-medium text-[#FBF2DD]/90">
                    {day}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Gold Hairline Divider */}
        <div className="relative z-10 my-6 flex items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8CC82]/55" />
          <span className="font-cinzel text-gold-shimmer text-[9.5px] font-semibold tracking-[0.3em] uppercase">
            Counting Down
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8CC82]/55" />
        </div>

        {/* Live Countdown Grid — translucent dark-velvet gold-trimmed tiles */}
        <div className="relative z-10 grid grid-cols-4 gap-2">
          {stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16, x: idx < 2 ? -12 : 12 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center rounded-xl border border-[#E8CC82]/35 bg-[#1E040A]/55 py-2.5 backdrop-blur-[2px]"
            >
              <span className="font-serif-editorial text-[1.65rem] leading-none font-semibold text-[#F8DF9C] tabular-nums drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                {s.value}
              </span>
              <span className="mt-1 text-[8.5px] font-medium tracking-[0.2em] uppercase text-[#E8CC82]/85">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
