import React from 'react';
import { ActionButtons } from './ActionButtons';
import { HERO_IMAGE } from '../data/studioData';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-24 text-white sm:py-32">
      {/* Foto de fundo */}
      <img
        src={HERO_IMAGE.src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Degradê da cor escura (#4A1830) para a principal (#C2477A) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(74,24,48,0.93) 0%, rgba(194,71,122,0.88) 100%)',
        }}
      />

      {/* Grade sutil */}
      <div
        aria-hidden="true"
        className="cinema-grid pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FBEAF1]">
          Atendimento em Boa Viagem, CE
        </p>

        <h2 className="font-cinema mt-3 text-[clamp(2.35rem,5vw,4rem)] leading-[1.06] text-white">
          Entre em contato
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Não hesite em entrar em contato conosco para agendar seu horário de
          design de sobrancelhas e começar a se sentir ainda melhor consigo
          mesma.
        </p>

        <div className="mt-9 flex justify-center">
          <ActionButtons tone="dark-bg" />
        </div>
      </div>
    </section>
  );
};
