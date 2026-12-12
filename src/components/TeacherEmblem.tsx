export function TeacherEmblem({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dimensions =
    size === 'sm' ? 'h-12 w-12' : size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';

  return (
    <div
      className={`${dimensions} relative shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-sky-600 via-indigo-600 to-teal-600 p-1 shadow-sm`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full rounded-xl bg-white/10">
        <defs>
          <linearGradient id="rbBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="55%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" rx="18" fill="url(#rbBg)" />
        {/* Subtle globe latitude/longitude arcs */}
        <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        <ellipse cx="60" cy="60" rx="22" ry="44" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <line x1="16" y1="60" x2="104" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <path d="M22 38 Q60 48 98 38" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
        <path d="M22 82 Q60 72 98 82" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
        {/* Rising golden sun & stylized mountain ridge */}
        <circle cx="88" cy="30" r="9" fill="#FBBF24" />
        <path d="M18 98 L44 68 L62 84 L82 62 L106 98 Z" fill="rgba(255,255,255,0.16)" />
        {/* Monogram RB */}
        <text
          x="60"
          y="69"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="36"
          letterSpacing="-1"
        >
          RB
        </text>
      </svg>
    </div>
  );
}
