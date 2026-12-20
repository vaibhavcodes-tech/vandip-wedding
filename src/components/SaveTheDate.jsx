import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#F5EDE1]/70 to-[#FAF6F0] px-6 py-16 text-center">
      <FloralCorners positions={['bottom-left', 'bottom-right']} size="w-28 sm:w-32" opacity={0.8} />
      {/* Ornate Modern Gold Arch Card (Ref 1 inspired) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="mx-auto max-w-[360px] rounded-t-[180px] rounded-b-[20px] border border-[#C49A45]/55 bg-[#F2E9DC]/75 px-6 pt-16 pb-8 shadow-[0_14px_40px_rgba(74,14,28,0.08)] backdrop-blur-sm"
      >
        <motion.p
          initial={{ opacity: 0, x: -42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-[2.25rem] leading-[1.38] text-[#4A0E1C] sm:text-[2.4rem]"
        >
          Save the Date
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel mt-1 text-[12px] tracking-[0.28em] uppercase text-[#967028]"
        >
          February 2027
        </motion.p>

        {/* Calendar Grid */}
        <div className="mt-6 grid grid-cols-7 gap-y-2.5 text-center">
          {DAYS_OF_WEEK.map((d) => (
            <div
              key={d}
              className="font-cinzel text-[10px] font-medium tracking-wider uppercase text-[#967028]"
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
                    <Heart className="animate-heart-beat absolute h-9 w-9 fill-[#4A0E1C] text-[#4A0E1C] drop-shadow-[0_4px_10px_rgba(74,14,28,0.35)]" />
                    <span className="relative z-10 text-[12px] font-semibold text-[#FAF6F0]">
                      {day}
                    </span>
                  </div>
                ) : (
                  <span className="font-serif-editorial text-[15px] text-[#2F1D1E]/85">{day}</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Hairline Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C49A45]/50" />
          <span className="font-cinzel text-[9px] tracking-[0.3em] uppercase text-[#967028]">
            Counting Down
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C49A45]/50" />
        </div>

        {/* Live Countdown Grid (staggered pop-up) */}
        <div className="grid grid-cols-4 gap-2">
          {stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18, x: idx < 2 ? -14 : 14 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center rounded-xl border border-[#C49A45]/30 bg-[#FAF6F0]/90 py-2.5 shadow-sm"
            >
              <span className="font-serif-editorial text-[1.65rem] leading-none font-semibold text-[#4A0E1C] tabular-nums">
                {s.value}
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.2em] uppercase text-[#967028]">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
