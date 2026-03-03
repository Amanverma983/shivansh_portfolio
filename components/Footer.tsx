'use client';

import { motion } from 'motion/react';
import { Code2, Instagram, Github, Linkedin, ArrowUp, Cpu, Globe } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-24 px-4 border-t border-white/5 bg-[#050505]">
      <div className="max-w-6xl mx-auto space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-8">
            <div className="w-20 h-20 rounded-full bg-[#c5a059]/5 border border-[#c5a059]/10 flex items-center justify-center shadow-2xl shadow-[#c5a059]/5">
              <Code2 className="w-10 h-10 text-[#c5a059]" />
            </div>
            <div className="space-y-2 text-left">
              <h3 className="font-serif text-3xl font-light text-[#f5f2ed] tracking-tight">Inder Dev</h3>
              <p className="font-sans text-[10px] text-[#c5a059] uppercase tracking-[0.4em] font-bold">Principal Architect v1.0</p>
            </div>
          </div>

          <div className="flex items-center gap-10">
            {[
              { icon: Github, href: 'https://github.com/Inder-Dev-0' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/inder-dev-463643322' },
                { icon: Instagram, href: 'https://www.instagram.com/inderdevvk139?utm_source=qr&igsh=dTZ0cWxwOHd0Ynd3' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ y: -5, color: '#c5a059' }}
                className="text-[#f5f2ed]/20 hover:text-[#c5a059] transition-all duration-500"
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, backgroundColor: '#c5a059', color: '#050505' }}
            className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center text-[#f5f2ed]/20 hover:border-[#c5a059] transition-all duration-700"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 border-t border-white/5">
          <div className="flex items-center gap-4 text-[#f5f2ed]/10">
            <Cpu className="w-4 h-4" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Specializing in AI & n8n</span>
          </div>
          <div className="flex items-center gap-4 text-[#f5f2ed]/10 justify-center">
            <Globe className="w-4 h-4" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Based in Delhi, India</span>
          </div>
          <div className="flex items-center gap-4 text-[#f5f2ed]/10 justify-end">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Status: Strategic Mastery</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-16 border-t border-white/5">
          <p className="font-sans text-[10px] text-[#f5f2ed]/10 uppercase tracking-[0.3em] font-bold">
            (c) 2026 INDER DEV. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-12">
            <div className="font-sans text-[10px] text-[#f5f2ed]/10 uppercase tracking-[0.3em] font-bold hover:text-[#c5a059] transition-colors duration-500">Privacy Protocol</div>
            <div className="font-sans text-[10px] text-[#f5f2ed]/10 uppercase tracking-[0.3em] font-bold hover:text-[#c5a059] transition-colors duration-500">Terms of Service</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
