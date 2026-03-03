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
        {/* Stylized Cursive Signature SVG - Traced from Image */}
        <svg
          width="500"
          height="160"
          viewBox="0 0 500 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[350px] md:max-w-[600px]"
        >
          <defs>
            <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <g transform="translate(300, 100) scale(1.3) translate(-190, -100)">
            {/* "Inderdev" cursive path - corrected spelling and refined tracing */}
            <motion.path
              d="M50 80 C 30 80, 30 40, 60 40 C 90 40, 60 120, 40 120 C 20 120, 40 90, 70 90 C 80 90, 80 110, 90 110 C 100 110, 100 90, 110 90 C 120 90, 120 110, 130 110 C 145 110, 145 40, 145 40 L 145 110 C 145 110, 130 110, 130 100 C 130 90, 145 90, 145 95 C 155 95, 165 90, 165 100 C 165 110, 155 110, 155 100 C 175 100, 175 85, 185 85 C 195 85, 185 110, 200 110 C 215 110, 215 40, 215 40 L 215 110 C 215 110, 200 110, 200 100 C 200 90, 215 90, 215 95 C 225 95, 235 90, 235 100 C 235 110, 225 110, 225 100 C 245 100, 255 90, 265 90 C 275 90, 265 110, 255 110 C 245 110, 255 100, 275 100"
              stroke="#f5f2ed"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#gold-glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 4, ease: 'easeInOut' }}
              style={{ filter: 'drop-shadow(0 0 12px rgba(197, 160, 89, 0.6))' }}
            />
          </g>

          {/* Underline Flourish */}
          <motion.path
            d="M50 135 Q 230 155 450 125"
            stroke="#c5a059"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 2, delay: 2.5 }}
          />
        </svg>

        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-sans text-[10px] tracking-[0.5em] text-[#c5a059] uppercase font-bold"
          >
            Initializing Strategic Mastery
          </motion.div>
          <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden mx-auto">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Background Royal Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c5a059]/5 blur-[150px] rounded-full pointer-events-none" />
    </motion.div>
  );
}
