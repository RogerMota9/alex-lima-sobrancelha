import React from 'react';
import { ExternalLink, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { ActionButtons } from './ActionButtons';
import { STUDIO_INFO } from '../data/studioData';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contato"
      className="border-t border-[#16181d]/8 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Dados de contato */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
              Onde estamos
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#16181d] sm:text-4xl lg:text-5xl">
              Fale conosco
            </h2>

            <dl className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FBEAF1] text-[#C2477A]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b616e]">
                    Endereço
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#16181d]">
                    {STUDIO_INFO.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FBEAF1] text-[#C2477A]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b616e]">
                    Telefone
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#16181d] tabular-nums">
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="transition-colors hover:text-[#C2477A]"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FBEAF1] text-[#C2477A]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b616e]">
                    E-mail
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#16181d] break-all">
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="transition-colors hover:text-[#C2477A]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FBEAF1] text-[#C2477A]">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b616e]">
                    Redes sociais
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#16181d]">
                    <a
                      href={STUDIO_INFO.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C2477A]"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-9">
              <ActionButtons tone="light-bg" />
            </div>
          </div>

          {/* Mapa do Google incorporado */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex-1 overflow-hidden rounded-[20px] border border-[#16181d]/10 bg-[#FBEAF1]/40 shadow-[0_18px_45px_rgba(22,24,29,0.08)] min-h-[340px]">
              <iframe
                title="Localização de Alex Lima Design Sobrancelha no Google Maps"
                src={STUDIO_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <a
                href={STUDIO_INFO.mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C2477A] transition-colors hover:text-[#4A1830]"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
