import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandEmblem } from './BrandEmblem';

export const CurtainIntro: React.FC = () => {
  const [open, setOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 680);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
          }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0c0f] text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <BrandEmblem size="lg" />
            <p className="font-cinema text-2xl tracking-wide text-white sm:text-3xl">
              Alex Lima Design Sobrancelha
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
