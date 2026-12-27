interface CraneSilhouetteProps {
  variant: 'telescopic' | 'boom' | 'compact' | 'heavy';
}

export function CraneSilhouette({variant}: CraneSilhouetteProps) {
  return (
    <svg
      viewBox="0 0 260 120"
      fill="none"
      aria-hidden="true"
      className="h-28 w-full max-w-[260px]"
    >
      {/* Ground line */}
      <line x1="12" y1="104" x2="248" y2="104" stroke="#52525B" strokeWidth="2" />
      <line
        x1="12"
        y1="108"
        x2="248"
        y2="108"
        stroke="#3F3F46"
        strokeWidth="1"
        strokeDasharray="6 6"
      />

      {variant === 'telescopic' && (
        <g>
          <rect x="40" y="80" width="96" height="16" fill="#27272A" stroke="#FACC15" strokeWidth="2" />
          <rect x="114" y="64" width="22" height="18" fill="#FACC15" />
          <rect x="120" y="68" width="12" height="8" fill="#18181B" />
          <circle cx="58" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="80" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="118" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <path d="M56 80 L56 62 L86 62 L86 80" fill="#3F3F46" stroke="#FACC15" strokeWidth="1.5" />
          <line x1="66" y1="68" x2="188" y2="20" stroke="#FACC15" strokeWidth="8" strokeLinecap="butt" />
          <line x1="184" y1="22" x2="212" y2="11" stroke="#E4E4E7" strokeWidth="4" />
          <line x1="210" y1="12" x2="210" y2="54" stroke="#A1A1AA" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M205 54 h10 l-2 10 h-6 z" fill="#FACC15" />
          <path d="M210 64 c0 5 4 7 0 11" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'boom' && (
        <g>
          <rect x="44" y="80" width="90" height="16" fill="#27272A" stroke="#FACC15" strokeWidth="2" />
          <rect x="112" y="65" width="22" height="16" fill="#FACC15" />
          <rect x="118" y="69" width="11" height="7" fill="#18181B" />
          <circle cx="62" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="116" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <path d="M60 80 L70 58 L92 58 L92 80" fill="#3F3F46" stroke="#FACC15" strokeWidth="1.5" />
          <path d="M74 64 L162 18 L174 26 L88 72 Z" fill="none" stroke="#FACC15" strokeWidth="2" />
          <line x1="100" y1="50" x2="114" y2="58" stroke="#FACC15" strokeWidth="1.5" />
          <line x1="124" y1="38" x2="138" y2="46" stroke="#FACC15" strokeWidth="1.5" />
          <line x1="148" y1="26" x2="160" y2="34" stroke="#FACC15" strokeWidth="1.5" />
          <line x1="168" y1="22" x2="196" y2="62" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="196" y1="62" x2="196" y2="74" stroke="#FACC15" strokeWidth="2" />
          <rect x="190" y="72" width="12" height="8" fill="#FACC15" />
        </g>
      )}

      {variant === 'compact' && (
        <g>
          <rect x="64" y="76" width="66" height="18" fill="#27272A" stroke="#FACC15" strokeWidth="2" />
          <rect x="64" y="58" width="28" height="20" fill="#FACC15" />
          <rect x="68" y="62" width="16" height="9" fill="#18181B" />
          <circle cx="82" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="116" cy="96" r="8" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <line x1="108" y1="74" x2="178" y2="34" stroke="#FACC15" strokeWidth="7" />
          <line x1="176" y1="35" x2="196" y2="24" stroke="#E4E4E7" strokeWidth="3.5" />
          <line x1="194" y1="25" x2="194" y2="64" stroke="#A1A1AA" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="189" y="64" width="10" height="8" fill="#FACC15" />
        </g>
      )}

      {variant === 'heavy' && (
        <g>
          <rect x="28" y="82" width="118" height="14" fill="#27272A" stroke="#FACC15" strokeWidth="2" />
          <rect x="122" y="66" width="24" height="17" fill="#FACC15" />
          <rect x="128" y="70" width="13" height="8" fill="#18181B" />
          <circle cx="44" cy="96" r="7" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="64" cy="96" r="7" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="108" cy="96" r="7" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="130" cy="96" r="7" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
          <rect x="52" y="60" width="48" height="22" fill="#3F3F46" stroke="#FACC15" strokeWidth="1.5" />
          <line x1="70" y1="64" x2="210" y2="16" stroke="#FACC15" strokeWidth="9" />
          <line x1="208" y1="16" x2="228" y2="9" stroke="#E4E4E7" strokeWidth="4" />
          <line x1="226" y1="10" x2="226" y2="56" stroke="#A1A1AA" strokeWidth="1.5" />
          <rect x="220" y="56" width="12" height="11" fill="#FACC15" />
        </g>
      )}
    </svg>
  );
}
