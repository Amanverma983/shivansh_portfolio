'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Expertise } from '@/components/Expertise';
import { CaseFiles } from '@/components/CaseFiles';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Preloader } from '@/components/Preloader';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative">
      <AnimatePresence mode="wait">
        {loading ? (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <Hero />
            <Expertise />
            <CaseFiles />
            <Skills />
            <Contact />
            <Footer />
            
            {/* Global Background Elements */}
            <div className="fixed inset-0 pointer-events-none z-[-1]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14, 165, 233,0.03),rgba(30,58,138,0.02),transparent_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

