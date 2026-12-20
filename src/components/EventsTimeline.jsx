import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Music,
  Flame,
  Utensils,
  Sparkles,
  Navigation,
  Heart,
  Clock,
  MapPin,
  CalendarPlus,
} from 'lucide-react';
import floralCrown from '../assets/floral-crown.png';
import FloralCorners from './FloralCorners';
import { WEDDING } from '../data/weddingData';
import { downloadIcsEvent } from '../utils/calendar';

const ICON_MAP = {
  music: Music,
  flame: Flame,
  utensils: Utensils,
  sparkles: Sparkles,
  navigation: Navigation,
  heart: Heart,
};

export default function EventsTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="functions"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#F6EEE3]/75 to-[#FAF6F0] px-6 py-16 text-center"
    >
      <FloralCorners positions={['bottom-left', 'bottom-right']} size="w-24 sm:w-28" opacity="opacity-65" />
      {/* Burgundy & Gold Botanical Floral Crown Divider (Ref 2 inspired) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85 }}
        className="mx-auto max-w-[300px]"
      >
        <img
          src={floralCrown}
          alt="Floral botanical ornament"
          className="mx-auto w-full object-contain drop-shadow-[0_4px_12px_rgba(74,14,28,0.08)] select-none"
        />
      </motion.div>

      <div className="mt-2">
        <motion.p
          initial={{ opacity: 0, x: -42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-[2.85rem] leading-[1.38] text-[#4A0E1C]"
        >
          Functions
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel mt-1 text-[10px] tracking-[0.34em] uppercase text-[#967028]"
        >
          30 January &ndash; 1 February 2027
        </motion.p>
      </div>

      {/* Modern Vertical Scroll-Drawn Timeline (Date, Time & Place ONLY) */}
      <div ref={containerRef} className="relative mx-auto mt-10 max-w-[380px]">
        {/* Static subtle center line */}
        <div className="pointer-events-none absolute top-4 bottom-4 left-6 w-px bg-[#C49A45]/25" />
        {/* Animated gold line drawing on scroll */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
          className="bg-gold-foil pointer-events-none absolute top-4 bottom-4 left-6 w-[1.5px]"
        />

        <div className="flex flex-col gap-5">
          {WEDDING.functions.map((fn, idx) => {
            const Icon = ICON_MAP[fn.icon] || Heart;
            const isMain = Boolean(fn.highlight);

            return (
              <motion.article
                key={fn.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -44 : 44, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.72,
                  delay: Math.min(idx * 0.04, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 text-left"
              >
                {/* Node icon on the timeline */}
                <div
                  className={`absolute top-5 left-[8px] z-10 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm ${
                    isMain
                      ? 'border-[#E8CC82] bg-[#4A0E1C] text-[#F5E2AA]'
                      : 'border-[#C49A45]/60 bg-[#FAF6F0] text-[#4A0E1C]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>

                {/* Function Card */}
                <div
                  className={`rounded-2xl border p-4 transition ${
                    isMain
                      ? 'border-[#C49A45]/75 bg-gradient-to-br from-[#4A0E1C] to-[#2F0812] text-[#FAF6F0] shadow-[0_14px_34px_rgba(74,14,28,0.28)]'
                      : 'border-[#C49A45]/30 bg-[#FBF8F3]/90 text-[#2F1D1E] shadow-[0_6px_22px_rgba(74,14,28,0.06)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p
                        className={`font-cinzel text-[9.5px] font-medium tracking-[0.26em] uppercase ${
                          isMain ? 'text-[#E8CC82]' : 'text-[#967028]'
                        }`}
                      >
                        {fn.day} &bull; {fn.dateShort}
                      </p>
                      <h3
                        className={`font-serif-editorial mt-1 text-[1.45rem] leading-tight font-semibold ${
                          isMain ? 'text-[#FAF6F0]' : 'text-[#4A0E1C]'
                        }`}
                      >
                        {fn.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => downloadIcsEvent(fn)}
                      title={`Add ${fn.title} to calendar`}
                      aria-label={`Add ${fn.title} to calendar`}
                      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition active:scale-90 ${
                        isMain
                          ? 'border-[#E8CC82]/45 bg-[#FAF6F0]/10 text-[#F5E2AA] hover:bg-[#FAF6F0]/20'
                          : 'border-[#C49A45]/35 bg-[#F2E9DC]/70 text-[#4A0E1C] hover:bg-[#EAE0D0]'
                      }`}
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Time & Place ONLY */}
                  <div className="mt-3 flex flex-col gap-1.5">
                    <div
                      className={`flex items-center gap-2 text-[13px] ${
                        isMain ? 'text-[#F5E6C8]' : 'text-[#2F1D1E]/90'
                      }`}
                    >
                      <Clock
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isMain ? 'text-[#E8CC82]' : 'text-[#C49A45]'
                        }`}
                      />
                      <span className="font-medium">{fn.time}</span>
                      <span className="opacity-45">&bull;</span>
                      <span className="text-[12px] opacity-80">{fn.date}</span>
                    </div>

                    <div
                      className={`flex items-start gap-2 text-[12.5px] leading-snug ${
                        isMain ? 'text-[#F3E7E9]/90' : 'text-[#6E5255]'
                      }`}
                    >
                      <MapPin
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isMain ? 'text-[#E8CC82]' : 'text-[#C49A45]'
                        }`}
                      />
                      <span>
                        {fn.place}
                        {fn.city && !fn.place.includes(fn.city) ? `, ${fn.city}` : ''}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
