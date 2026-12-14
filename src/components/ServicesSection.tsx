import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsappUrl } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
              O que fazemos
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#16181d] sm:text-4xl lg:text-5xl">
              Nossos serviços
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#5b616e]">
            Técnicas dedicadas ao design de sobrancelhas para valorizar a sua
            expressão com naturalidade e equilíbrio.
          </p>
        </div>

        {/* Grade editorial com cartões numerados de 01 a 04 */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#16181d]/8 bg-white shadow-[0_14px_38px_rgba(22,24,29,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(74,24,48,0.12)]"
            >
              {/* Foto no alto com revelação em cortina e zoom no hover */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FBEAF1]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  curtainReveal={true}
                  curtainColor="#4A1830"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 rounded-[10px] bg-[#0b0c0f]/75 px-2.5 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-sm tabular-nums">
                  {service.number}
                </div>
              </div>

              {/* Conteúdo */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-[#16181d]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5b616e]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#16181d]/8">
                  <a
                    href={buildWhatsappUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2477A] transition-colors duration-200 hover:text-[#4A1830]"
                  >
                    <span>Agendar horário</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
