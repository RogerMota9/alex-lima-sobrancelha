import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-[#0b0c0f] py-20 text-white sm:py-28"
    >
      {/* Brilho sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#4A1830]/40 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2477A]">
            Como funciona
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
            Nossos passos para você
          </h2>
        </div>

        {/* Três passos com círculos numerados ligados por uma linha */}
        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Linha conectora horizontal (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-[#C2477A]/20 via-[#C2477A] to-[#C2477A]/20 md:block"
          />

          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col items-start md:items-center md:text-center"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#C2477A]/60 bg-[#4A1830] text-lg font-bold text-white shadow-[0_0_0_8px_#0b0c0f] tabular-nums">
                {step.number}
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed tracking-[0.01em] text-white/75 sm:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
