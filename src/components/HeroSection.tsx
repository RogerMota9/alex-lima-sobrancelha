import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ActionButtons } from './ActionButtons';
import { BrandLockup } from './BrandEmblem';
import { HERO_IMAGE, SERVICES, STUDIO_INFO } from '../data/studioData';

interface HeroSectionProps {
  onNavigate?: (href: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const handleServiceClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="topo"
      ref={heroRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-gradient-to-b from-[#4A1830] via-[#270d1b] to-[#0b0c0f] pt-28 pb-16 text-white lg:min-h-screen lg:pt-32 lg:pb-20"
    >
      {/* Foto de fundo com zoom ao rolar e véu escuro na cor escura */}
      <motion.div
        style={{ scale: photoScale, y: photoY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          referrerPolicy="no-referrer"
          className="animate-hero-zoom h-full w-full object-cover object-[center_35%] opacity-40"
        />
      </motion.div>

      {/* Véu escuro Cinema (#4A1830 -> #0b0c0f) para contraste AA/AAA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#4A1830]/88 via-[#1e0a15]/80 to-[#0b0c0f]/94"
      />

      {/* Grade sutil no fundo do topo */}
      <div
        aria-hidden="true"
        className="cinema-grid pointer-events-none absolute inset-0 z-0 opacity-65"
      />

      {/* Bolhas de cor desfocadas */}
      <div
        aria-hidden="true"
        className="animate-orb-float pointer-events-none absolute -top-20 -left-20 z-0 h-80 w-80 rounded-full bg-[#C2477A]/28 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-float pointer-events-none absolute right-0 bottom-10 z-0 h-96 w-96 rounded-full bg-[#C2477A]/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna principal */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#FBEAF1]/90 sm:text-sm"
            >
              {STUDIO_INFO.specialty}
              <span aria-hidden="true" className="mx-2.5 text-[#C2477A]">
                ·
              </span>
              {STUDIO_INFO.city}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-cinema text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.03] tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(194,71,122,0.22)]"
            >
              Realce a beleza natural do seu olhar
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#FBEAF1]/82 sm:text-lg"
            >
              {STUDIO_INFO.name} oferece design de sobrancelhas personalizado,
              henna, brow lamination e cuidados faciais em {STUDIO_INFO.city}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-8"
            >
              <ActionButtons tone="dark-bg" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-6 text-xs text-white/65 sm:text-sm"
            >
              {STUDIO_INFO.addressShort}
            </motion.p>
          </div>

          {/* Cartão de vidro à direita com emblema e lista dos 4 serviços */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-[20px] border border-white/15 bg-white/[0.08] p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(11,12,15,0.45)] sm:p-7">
              <BrandLockup variant="light" showSubtitle={true} size="md" />

              <div className="my-5 h-px bg-white/12" />

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBEAF1]/75">
                Especialidades do estúdio
              </p>

              <ul className="space-y-2.5">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#${service.id}`}
                      onClick={(e) => handleServiceClick(e, `#${service.id}`)}
                      className="group flex items-center justify-between gap-3 rounded-[14px] border border-white/10 bg-white/[0.04] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2477A]/60 hover:bg-white/[0.1]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-cinema text-lg text-[#FBEAF1] tabular-nums">
                          {service.number}
                        </span>
                        <span className="truncate text-sm font-medium text-white">
                          {service.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-white/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FBEAF1]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
