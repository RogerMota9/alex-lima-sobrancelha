import React from 'react';

interface BrandEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  size = 'md',
  className = '',
}) => {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
        ? 'w-14 h-14'
        : 'w-11 h-11';

  const iconDimensions =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';

  return (
    <div
      className={`relative shrink-0 ${dimensions} rounded-full rounded-tr-none overflow-hidden shadow-[0_8px_24px_rgba(74,24,48,0.28)] ${className}`}
      style={{
        background: 'linear-gradient(135deg, #C2477A 0%, #4A1830 100%)',
      }}
      aria-hidden="true"
    >
      {/* Brilho suave no canto superior esquerdo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 18% 18%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 56%)',
        }}
      />
      {/* Contorno fino branco translúcido por dentro */}
      <div className="absolute inset-[2.5px] rounded-full rounded-tr-none border border-white/35 pointer-events-none" />

      {/* Ícone de traço branco representando Design de Sobrancelhas & Clínica de estética */}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={iconDimensions}
        >
          {/* Arco de sobrancelha estilizado e elegante */}
          <path
            d="M4.5 15.2C8.2 10.6 13.8 9.2 19.6 11.4C21.6 12.1 23 13.3 23.8 14.5"
            stroke="white"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 16.4C9.5 13.4 14.2 12.4 19.2 13.9"
            stroke="white"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />
          {/* Contorno sutil do olhar em harmonia */}
          <path
            d="M7.5 19.2C10.8 17.5 15.2 17.4 19.2 19.2"
            stroke="white"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          {/* Ponto focal de simetria do arco */}
          <path
            d="M15.4 6.5V8.4M14.45 7.45H16.35"
            stroke="white"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

interface BrandLockupProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  size?: 'sm' | 'md';
}

export const BrandLockup: React.FC<BrandLockupProps> = ({
  variant = 'dark',
  showSubtitle = true,
  size = 'md',
}) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#16181d]';

  return (
    <div className="flex items-center gap-3 min-w-0">
      <BrandEmblem size={size} />
      <div className="min-w-0 leading-tight">
        <span
          className={`block font-bold tracking-tight truncate ${
            size === 'sm' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${titleColor}`}
        >
          Alex Lima Design Sobrancelha
        </span>
        {showSubtitle && (
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            Clínica de estética
          </span>
        )}
      </div>
    </div>
  );
};
