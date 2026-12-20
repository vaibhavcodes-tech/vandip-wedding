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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#F5EDE1]/65 to-[#FAF6F0] px-6 pt-20 pb-16 text-center">
      {/* Mirrored top-left & top-right corner floral sprays matching Our Gallery */}
      <FloralCorners positions={['top-left', 'top-right']} size="w-28 sm:w-32" opacity={0.82} />

      {/* Ornate Royal Palace Gate Card (pointed Mughal arch + double gold line + corner pillar accents) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-[360px]"
      >
        {/* Pointed Royal Arch Gate Top Crown SVG */}
        <div className="relative w-full leading-none">
          <svg
            viewBox="0 0 360 116"
            className="block h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="calGateGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B88E3B" />
                <stop offset="50%" stopColor="#E8CC82" />
                <stop offset="100%" stopColor="#B88E3B" />
              </linearGradient>
              <linearGradient id="calGateFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F4ECE0" />
                <stop offset="100%" stopColor="#F2E9DC" />
              </linearGradient>
            </defs>

            {/* Outer pointed palace ogee arch fill */}
            <path
              d="M0,116 L0,104 C0,64 42,40 94,32 C136,25 162,16 180,2 C198,16 224,25 266,32 C318,40 360,64 360,104 L360,116 Z"
              fill="url(#calGateFill)"
            />
            {/* Outer crisp gold gate stroke */}
            <path
              d="M0,116 L0,104 C0,64 42,40 94,32 C136,25 162,16 180,2 C198,16 224,25 266,32 C318,40 360,64 360,104 L360,116"
              fill="none"
              stroke="url(#calGateGold)"
              strokeWidth="1.5"
            />
            {/* Inner delicate double-arch hairline */}
            <path
              d="M8,116 L8,104 C8,70 46,48 96,40 C138,33 162,24 180,11 C198,24 222,33 264,40 C314,48 352,70 352,104 L352,116"
              fill="none"
              stroke="#C49A45"
              strokeWidth="0.75"
              opacity="0.58"
            />

            {/* Ornate scalloped gate filigree dot accents along arch shoulders */}
            {[56, 108, 252, 304].map((x, idx) => (
              <circle
                key={idx}
                cx={x}
                cy={idx === 0 || idx === 3 ? 52 : 38}
                r="1.8"
                fill="#C49A45"
                opacity="0.75"
              />
            ))}

            {/* Small shoulder pillar finials */}
            <line x1="0" y1="104" x2="14" y2="104" stroke="#C49A45" strokeWidth="1.2" opacity="0.75" />
            <line x1="346" y1="104" x2="360" y2="104" stroke="#C49A45" strokeWidth="1.2" opacity="0.75" />
            <circle cx="0" cy="104" r="2.2" fill="#E8CC82" stroke="#967028" strokeWidth="0.8" />
            <circle cx="360" cy="104" r="2.2" fill="#E8CC82" stroke="#967028" strokeWidth="0.8" />

            {/* Royal apex lotus/diamond finial */}
            <polygon
              points="180,-4 186,2 180,8 174,2"
              fill="#C49A45"
              stroke="#FFF2C6"
              strokeWidth="0.8"
            />
          </svg>

          {/* Script title nestled seamlessly inside the wide palace arch opening */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center pb-1">
            <motion.p
              initial={{ opacity: 0, x: -34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-script text-[2.3rem] leading-[1.35] text-[#4A0E1C] sm:text-[2.5rem]"
            >
              Save the Date
            </motion.p>
          </div>
        </div>

        {/* Lower Gate Body with matching double antique-gold pillar borders */}
        <div className="relative -mt-px rounded-b-[18px] border-x-[1.5px] border-b-[1.5px] border-[#C49A45]/75 bg-[#F2E9DC]/95 px-6 pt-1 pb-8 shadow-[0_14px_38px_rgba(74,14,28,0.09)]">
          {/* Inner double-line gold pillar border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[7px] top-0 bottom-[7px] rounded-b-[12px] border-x border-b border-[#C49A45]/40"
          />

          <motion.p
            initial={{ opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-cinzel relative z-10 text-[12px] tracking-[0.28em] uppercase text-[#967028]"
          >
            February 2027
          </motion.p>

          {/* Calendar Grid */}
          <div className="relative z-10 mt-6 grid grid-cols-7 gap-y-2.5 text-center">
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
          <div className="relative z-10 my-6 flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C49A45]/50" />
            <span className="font-cinzel text-[9px] tracking-[0.3em] uppercase text-[#967028]">
              Counting Down
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C49A45]/50" />
          </div>

          {/* Live Countdown Grid */}
          <div className="relative z-10 grid grid-cols-4 gap-2">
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
        </div>
      </motion.div>
    </section>
  );
}
