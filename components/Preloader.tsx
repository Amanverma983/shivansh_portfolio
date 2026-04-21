'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 1000); // Wait for exit animation
    }, 3500); // Duration of signature animation

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center overflow-hidden"
    >
      <div className="relative flex flex-col items-center gap-12">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-8xl md:text-9xl mb-6 font-normal tracking-wide text-[#f5f2ed] capitalize"
          style={{ fontFamily: 'var(--font-cursive)', textShadow: "0 0 20px rgba(14, 165, 233, 0.6)" }}
        >
          Shivansh
        </motion.h1>

        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-sans text-[10px] tracking-[0.5em] text-[#0ea5e9] uppercase font-bold"
          >
            Initializing Strategic Mastery
          </motion.div>
          <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden mx-auto">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0ea5e9] to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Background Royal Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0ea5e9]/5 blur-[150px] rounded-full pointer-events-none" />
    </motion.div>
  );
}

