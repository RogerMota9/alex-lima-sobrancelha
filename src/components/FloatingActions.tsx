import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface FloatingActionsProps {
  onScrollTop?: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  onScrollTop,
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    if (onScrollTop) {
      onScrollTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {showBackToTop && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#16181d]/12 bg-white/92 px-3.5 text-xs font-semibold text-[#16181d] shadow-[0_8px_24px_rgba(11,12,15,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2477A] hover:text-[#C2477A]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Voltar ao topo</span>
        </button>
      )}

      {/* Botão redondo flutuante de WhatsApp no celular */}
      <a
        href={STUDIO_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="md:hidden flex h-13 w-13 items-center justify-center rounded-full bg-[#C2477A] text-white shadow-[0_10px_26px_rgba(194,71,122,0.45)] transition-transform duration-200 active:scale-95"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
};
