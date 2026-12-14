import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ABOUT_IMAGE, STUDIO_INFO, WHY_CHOOSE_US } from '../data/studioData';
import { BrandEmblem } from './BrandEmblem';
import { ResilientImage } from './ResilientImage';

const ABOUT_TEXT =
  'A Alex Lima Design Sobrancelha é uma clínica de estética dedicada ao design de sobrancelhas em Boa Viagem, CE, na Rua Antônio Ivani Soares Vieira, 24. Oferecemos um atendimento personalizado para realçar o seu olhar com naturalidade e bem-estar.';

const ABOUT_WORDS = ABOUT_TEXT.split(' ');

interface IlluminatedWordProps {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  reducedMotion: boolean;
}

const IlluminatedWord: React.FC<IlluminatedWordProps> = ({
  word,
  index,
  total,
  progress,
  reducedMotion,
}) => {
  const start = (index / total) * 0.72;
  const end = start + 0.18;
  const opacity = useTransform(progress, [start, end], [0.42, 1]);

  if (reducedMotion) {
    return <span className="inline-block mr-[0.28em]">{word}</span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
};

export const AboutSection: React.FC = () => {
  const textRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 85%', 'end 45%'],
  });

  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#FBEAF1] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Foto grande à esquerda com emblema flutuando no canto */}
          <div className="relative lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[20px] shadow-[0_24px_60px_rgba(74,24,48,0.14)] sm:min-h-[480px]">
              <ResilientImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                curtainReveal={true}
                curtainColor="#4A1830"
                className="h-full w-full"
                imgClassName="object-left"
              />
            </div>

            {/* Emblema flutuando no canto */}
            <div className="absolute -right-2 -bottom-4 z-20 flex items-center gap-3 rounded-[16px] border border-[#16181d]/8 bg-white/95 p-3.5 shadow-[0_14px_34px_rgba(74,24,48,0.16)] backdrop-blur-md sm:right-4 sm:bottom-4">
              <BrandEmblem size="md" />
              <div className="pr-1">
                <p className="text-xs font-bold text-[#16181d]">
                  {STUDIO_INFO.name}
                </p>
                <p className="text-[11px] font-medium text-[#C2477A]">
                  {STUDIO_INFO.city}
                </p>
              </div>
            </div>
          </div>

          {/* Direita: título, texto palavra por palavra e "Por que nos escolher" */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
              Sobre nós
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#16181d] sm:text-4xl lg:text-5xl">
              {STUDIO_INFO.name}
            </h2>

            <p
              ref={textRef}
              className="mt-6 text-lg leading-relaxed font-medium text-[#16181d] sm:text-xl"
            >
              {ABOUT_WORDS.map((word, idx) => (
                <IlluminatedWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={ABOUT_WORDS.length}
                  progress={scrollYProgress}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </p>

            {/* Por que nos escolher com três itens numerados em cartões */}
            <div className="mt-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#4A1830]">
                Por que nos escolher
              </h3>

              <div className="mt-4 space-y-3.5">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="flex items-start gap-4 rounded-[16px] border border-[#4A1830]/10 bg-white/85 p-5 shadow-[0_6px_20px_rgba(74,24,48,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="font-cinema text-2xl leading-none font-normal text-[#C2477A] tabular-nums">
                      {item.number}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-[#16181d]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#5b616e]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
