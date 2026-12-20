const PETALS = [
  { left: '5%', size: 12, delay: '0s', duration: '14s', driftX: '34px', driftRot: '220deg', color: '#F5E7DB' },
  { left: '16%', size: 9, delay: '2.8s', duration: '17s', driftX: '-26px', driftRot: '190deg', color: '#D7B36A' },
  { left: '28%', size: 11, delay: '5.5s', duration: '15.5s', driftX: '40px', driftRot: '280deg', color: '#C98A96' },
  { left: '41%', size: 8, delay: '1.2s', duration: '19s', driftX: '-32px', driftRot: '210deg', color: '#F9F0E6' },
  { left: '53%', size: 11, delay: '7.4s', duration: '16s', driftX: '24px', driftRot: '260deg', color: '#CC8F9B' },
  { left: '66%', size: 9, delay: '3.9s', duration: '18s', driftX: '-38px', driftRot: '230deg', color: '#E3C685' },
  { left: '79%', size: 12, delay: '9.1s', duration: '15s', driftX: '-22px', driftRot: '250deg', color: '#F2DDD3' },
  { left: '92%', size: 10, delay: '6.2s', duration: '17.5s', driftX: '-30px', driftRot: '200deg', color: '#BE7584' },
  { left: '11%', size: 7, delay: '10.6s', duration: '20s', driftX: '28px', driftRot: '180deg', color: '#E8CC82' },
  { left: '47%', size: 10, delay: '12.1s', duration: '16.5s', driftX: '36px', driftRot: '240deg', color: '#FAF2EB' },
  { left: '72%', size: 8, delay: '13.4s', duration: '19.5s', driftX: '-28px', driftRot: '215deg', color: '#D9A7AE' },
  { left: '86%', size: 9, delay: '0.8s', duration: '21s', driftX: '-24px', driftRot: '265deg', color: '#E8CC82' },
];

export default function AmbientPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 mx-auto max-w-[460px] overflow-hidden"
    >
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="absolute -top-6 rounded-tl-full rounded-br-full opacity-0 shadow-[0_2px_6px_rgba(74,14,28,0.12)]"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            background: `linear-gradient(145deg, ${p.color}, rgba(255,252,248,0.55))`,
            animation: `petal-drift ${p.duration} linear ${p.delay} infinite`,
            '--drift-x': p.driftX,
            '--drift-rot': p.driftRot,
          }}
        />
      ))}
    </div>
  );
}
