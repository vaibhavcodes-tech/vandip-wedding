import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone } from 'lucide-react';
import floralCrown from '../assets/floral-crown.png';
import FloralCorners from './FloralCorners';
import { WEDDING } from '../data/weddingData';

export default function VenuesSection() {
  return (
    <section
      id="venues"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#F7EFE4] to-[#FAF6F0] px-6 pt-6 pb-14 text-center"
    >
      {/* Both left & right mirrored floral corner sprays */}
      <FloralCorners positions={['top-left', 'top-right']} size="w-28 sm:w-32" opacity={0.8} />

      {/* Big centered botanical floral crown rotated 180° upward right between the corner roses */}
      <div
        className="relative z-10 mx-auto mb-4 max-w-[300px]"
        style={{ transform: 'rotate(180deg)' }}
      >
        <motion.img
          src={floralCrown}
          alt="Floral botanical ornament"
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto block w-full object-contain drop-shadow-[0_4px_12px_rgba(74,14,28,0.08)] select-none"
        />
      </div>

      <div className="relative z-10">
        <motion.p
          initial={{ opacity: 0, x: -38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[10px] tracking-[0.38em] uppercase text-[#967028]"
        >
          The Details
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-script mt-0 text-[2.65rem] leading-[1.38] text-[#4A0E1C]"
        >
          Venues
        </motion.p>
      </div>

      <div className="mx-auto mt-8 flex max-w-[380px] flex-col gap-4">
        {WEDDING.venues.map((v, idx) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -48 : 48, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#C49A45]/35 bg-[#F2E9DC]/70 p-5 text-center shadow-[0_10px_28px_rgba(74,14,28,0.06)]"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#FAF6F0] text-[#4A0E1C]">
              <MapPin className="h-4 w-4" />
            </div>

            <p className="font-cinzel mt-3 text-[9.5px] font-medium tracking-[0.3em] uppercase text-[#967028]">
              {v.tag}
            </p>
            <h3 className="font-serif-editorial mt-1 text-[1.45rem] font-semibold text-[#4A0E1C]">
              {v.title}
            </h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-[#4D3436]">{v.address}</p>
            <p className="mt-2 text-[11px] font-medium tracking-wide text-[#967028]">
              {v.eventsNote}
            </p>

            <a
              href={v.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#4A0E1C]/20 bg-[#4A0E1C] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#FAF6F0] shadow-sm transition hover:bg-[#611526] active:scale-95"
            >
              <Navigation className="h-3.5 w-3.5 text-[#E8CC82]" />
              <span>Open in Google Maps</span>
            </a>
          </motion.div>
        ))}

        {/* Quick Tap-to-Call Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-2 flex flex-wrap items-center justify-center gap-2.5"
        >
          {WEDDING.contacts.map((c) => (
            <a
              key={c.tel}
              href={`tel:${c.tel}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#C49A45]/45 bg-[#FAF6F0] px-4 py-2 text-[12px] font-medium text-[#4A0E1C] shadow-sm transition hover:bg-[#F2E9DC] active:scale-95"
            >
              <Phone className="h-3.5 w-3.5 text-[#967028]" />
              <span>{c.display}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
