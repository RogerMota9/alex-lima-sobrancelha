import React from 'react';
import { BrandLockup } from './BrandEmblem';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="bg-[#0b0c0f] pt-16 pb-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-center md:justify-between">
          <BrandLockup variant="light" showSubtitle={true} size="md" />

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/75"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="transition-colors hover:text-[#FBEAF1]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Nome editorial estilo Cinema no rodapé */}
        <div className="py-10 border-b border-white/10">
          <p className="font-cinema text-[clamp(2.1rem,6.2vw,5.25rem)] leading-[0.98] tracking-[-0.02em] text-white/90">
            {STUDIO_INFO.name}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>© 2026 {STUDIO_INFO.name}. Todos os direitos reservados.</p>
          <p>{STUDIO_INFO.city}</p>
        </div>
      </div>
    </footer>
  );
};
