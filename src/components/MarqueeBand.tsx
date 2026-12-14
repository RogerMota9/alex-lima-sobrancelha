import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SERVICES } from '../data/studioData';

export const MarqueeBand: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollOffset = useTransform(scrollY, [0, 1200], [0, -140]);

  const items = [...SERVICES, ...SERVICES, ...SERVICES];

  return (
    <div
      className="marquee-wrapper relative overflow-hidden bg-[#C2477A] py-4 text-white select-none"
      aria-label="Serviços oferecidos"
    >
      <motion.div style={{ x: scrollOffset }} className="will-change-transform">
        <div className="animate-marquee flex items-center gap-8">
          {items.map((service, idx) => (
            <div
              key={`${service.id}-${idx}`}
              className="flex items-center gap-8 whitespace-nowrap shrink-0"
            >
              <span className="text-sm font-semibold tracking-wide sm:text-base">
                {service.title}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white/60"
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
