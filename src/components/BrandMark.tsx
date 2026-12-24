interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Símbolo minimalista representando movimento fluido, equilíbrio e cuidado.
 */
export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const isLight = variant === 'light';
  const primaryStroke = isLight ? '#FFFFFF' : '#0B1F3A';
  const accentColor = isLight ? '#2DD4BF' : '#0E7490';
  const textColor = isLight ? 'text-white' : 'text-[#0B1F3A]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill={isLight ? 'rgba(255,255,255,0.08)' : '#EBF3F7'}
          stroke={isLight ? 'rgba(255,255,255,0.16)' : '#D8E6EE'}
          strokeWidth="1"
        />
        <path
          d="M9.5 24.5C12.2 16.8 16.3 12 21.5 12C24.3 12 26.2 13.5 27.2 15.8"
          stroke={accentColor}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M9.5 24.5C13.8 23.2 18.2 19.9 21.9 16C23.7 14.1 25.4 12.6 27.2 12"
          stroke={primaryStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="27" cy="11.2" r="2.1" fill={accentColor} />
      </svg>
      <span className={`font-display text-[17px] font-bold tracking-[0.06em] ${textColor}`}>
        FISIOCLINICA
      </span>
    </span>
  );
}
