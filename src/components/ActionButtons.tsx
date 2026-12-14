import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface ActionButtonsProps {
  tone?: 'dark-bg' | 'light-bg';
  whatsappHref?: string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  tone = 'dark-bg',
  whatsappHref = STUDIO_INFO.whatsappHref,
}) => {
  const secondaryStyles =
    tone === 'dark-bg'
      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-white/40'
      : 'border-[#16181d]/15 bg-white text-[#16181d] hover:border-[#C2477A]/40 hover:bg-[#FBEAF1]/60';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-shimmer inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[14px] bg-[#C2477A] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(194,71,122,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b03c6d] whitespace-nowrap shrink-0"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Chamar no WhatsApp</span>
      </a>

      <a
        href={STUDIO_INFO.phoneHref}
        className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] border px-5 py-3 text-sm font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${secondaryStyles}`}
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Ligar agora</span>
      </a>

      <a
        href={STUDIO_INFO.emailHref}
        className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[14px] border px-5 py-3 text-sm font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${secondaryStyles}`}
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Enviar e-mail</span>
      </a>
    </div>
  );
};
