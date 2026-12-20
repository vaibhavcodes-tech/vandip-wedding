/**
 * Embossed antique-gold botanical lotus & rose crest for the royal wax seals (no text).
 */
export default function WaxSealCrest({ className = 'h-16 w-16' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} drop-shadow-[0_1px_1px_rgba(255,246,210,0.65)]`}
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle outer beaded filigree ring */}
      <circle
        cx="50"
        cy="50"
        r="43"
        stroke="#5E3C0B"
        strokeWidth="0.9"
        strokeDasharray="1.8 3.2"
        opacity="0.7"
      />
      <circle cx="50" cy="50" r="38" stroke="#68430D" strokeWidth="1" opacity="0.5" />

      {/* 8 outer embossed lotus/rose petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`outer-${i}`} transform={`rotate(${i * 45} 50 50)`}>
          <path
            d="M50,15 C58,24 60,36 50,44 C40,36 42,24 50,15 Z"
            fill="#8D6119"
            fillOpacity="0.28"
            stroke="#5A3908"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M50,21 C53,27 53,34 50,39 C47,34 47,27 50,21 Z"
            fill="#FFF2BE"
            fillOpacity="0.26"
          />
        </g>
      ))}

      {/* 8 alternating delicate inner leaves/petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`inner-${i}`} transform={`rotate(${i * 45 + 22.5} 50 50)`}>
          <path
            d="M50,24 C55,31 55,39 50,45 C45,39 45,31 50,24 Z"
            fill="#6D470F"
            fillOpacity="0.24"
            stroke="#5B3A09"
            strokeWidth="0.95"
          />
        </g>
      ))}

      {/* Tiny radial pearl dots between outer petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`dot-${i}`} transform={`rotate(${i * 45 + 22.5} 50 50)`}>
          <circle cx="50" cy="18" r="1.8" fill="#5A3908" opacity="0.65" />
          <circle cx="49.4" cy="17.4" r="0.6" fill="#FFF3C6" opacity="0.7" />
        </g>
      ))}

      {/* Center rose core medallion */}
      <circle cx="50" cy="50" r="11" fill="#7D5414" fillOpacity="0.32" stroke="#533307" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="6.5" stroke="#FFF2BE" strokeWidth="0.9" opacity="0.55" />
      <circle cx="50" cy="50" r="3" fill="#4D2F06" opacity="0.85" />
    </svg>
  );
}
