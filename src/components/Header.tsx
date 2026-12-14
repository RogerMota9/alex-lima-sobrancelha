import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';

interface HeaderProps {
  onNavigate?: (href: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0b0c0f]/82 backdrop-blur-md shadow-[0_10px_30px_rgba(11,12,15,0.22)]'
          : 'border-b border-white/10 bg-[#0b0c0f]/45 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="#topo"
          onClick={(e) => handleLinkClick(e, '#topo')}
          className="flex min-w-0 items-center gap-3 whitespace-nowrap shrink-0"
        >
          <BrandEmblem size="sm" />
          <span className="max-w-[185px] truncate text-sm font-bold tracking-tight text-white sm:max-w-none sm:text-base">
            {STUDIO_INFO.name}
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#C2477A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <a
            href={STUDIO_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex min-h-[40px] items-center gap-2 rounded-[12px] bg-[#C2477A] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(194,71,122,0.35)] transition-all duration-200 hover:bg-[#b03c6d] sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Chamar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
