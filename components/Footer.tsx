'use client';

import { motion } from 'motion/react';
import { Code2, Twitter, Github, Linkedin, ArrowUp, Cpu, Globe } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-24 px-4 border-t border-white/5 bg-[#050505]">
      <div className="max-w-6xl mx-auto space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8">
            <div className="w-20 h-20 rounded-full bg-[#0ea5e9]/5 border border-[#0ea5e9]/10 flex items-center justify-center shadow-2xl shadow-[#0ea5e9]/5">
              <Code2 className="w-10 h-10 text-[#0ea5e9]" />
            </div>
            <div className="space-y-2 text-left">
              <h3 className="font-serif text-3xl font-light text-[#f5f2ed] tracking-tight">Shivansh</h3>
              <p className="font-sans text-[10px] text-[#0ea5e9] uppercase tracking-[0.4em] font-bold">AI/ML Undergraduate</p>
            </div>
          </div>

          <div className="flex items-center gap-10">
            {[
              { icon: Github, href: 'https://github.com/shivansh858' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/shivansh-b2o0r0n5' },
                { icon: Twitter, href: 'https://x.com/Shivanxh__' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ y: -5, color: '#0ea5e9' }}
                className="text-[#f5f2ed]/20 hover:text-[#0ea5e9] transition-all duration-500"
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, backgroundColor: '#0ea5e9', color: '#050505' }}
            className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center text-[#f5f2ed]/20 hover:border-[#0ea5e9] transition-all duration-700"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 border-t border-white/5">
          <div className="flex items-center gap-4 text-[#f5f2ed]/10">
            <Cpu className="w-4 h-4" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Specializing in AI & ML</span>
          </div>
          <div className="flex items-center gap-4 text-[#f5f2ed]/10 justify-center">
            <Globe className="w-4 h-4" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Based in Noida, India</span>
          </div>
          <div className="flex items-center gap-4 text-[#f5f2ed]/10 justify-end">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Status: Open for Internships</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-16 border-t border-white/5">
          <p className="font-sans text-[10px] text-[#f5f2ed]/10 uppercase tracking-[0.3em] font-bold">
            (c) 2026 SHIVANSH. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-12">
            <div className="font-sans text-[10px] text-[#f5f2ed]/10 uppercase tracking-[0.3em] font-bold hover:text-[#0ea5e9] transition-colors duration-500">Privacy Protocol</div>
            <div className="font-sans text-[10px] text-[#f5f2ed]/10 uppercase tracking-[0.3em] font-bold hover:text-[#0ea5e9] transition-colors duration-500">Terms of Service</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

