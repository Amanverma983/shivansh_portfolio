'use client';

import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Instagram, Globe, Code2, Cpu } from 'lucide-react';
import Image from 'next/image';
import profile from "images/Inderdev.jpeg"

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-24 px-4 relative overflow-hidden bg-[#050505]">
      {/* Royal Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#c5a059]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#1e3a8a]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[15%] right-[15%] w-32 h-32 border border-[#c5a059]/20 rounded-full pointer-events-none shadow-[0_0_30px_rgba(197,160,89,0.1)]"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[20%] left-[10%] w-40 h-40 border border-[#c5a059]/15 rounded-full pointer-events-none shadow-[0_0_40px_rgba(197,160,89,0.05)]"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-white/[0.03] rounded-full pointer-events-none"
      />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* Left Side: Text & Identity */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#c5a059]/20 bg-[#c5a059]/5 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] animate-pulse" />
            <span className="font-sans text-[11px] tracking-[0.2em] text-[#c5a059] uppercase font-medium">Available for Strategic Partnerships</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-7xl md:text-9xl font-serif font-light leading-[0.85] tracking-tight text-[#f5f2ed]">
              INDER <br />
              <span className="italic font-normal text-[#c5a059]">DEV</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#f5f2ed]/60 font-serif italic max-w-lg leading-relaxed">
              Architecting intelligent digital ecosystems. Specializing in AI, MERN Stack, and n8n Automation.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <motion.a
              href="#cases"
              whileHover={{ scale: 1.02, backgroundColor: '#c5a059', color: '#050505' }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 border border-[#c5a059] text-[#c5a059] rounded-full font-sans font-semibold text-sm tracking-widest uppercase flex items-center gap-4 transition-all duration-500"
            >
              Explore Portfolio
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: 'https://github.com/Inder-Dev-0' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/inder-dev-463643322' },
                { icon: Instagram, href: 'https://www.instagram.com/inderdevvk139?utm_source=qr&igsh=dTZ0cWxwOHd0Ynd3' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, color: '#c5a059' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 border border-white/5 rounded-full flex items-center justify-center text-[#f5f2ed]/40 hover:border-[#c5a059]/30 transition-all duration-500"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
 
          {/* Prestige Stats */}
          {/* <div className="grid grid-cols-3 gap-12 pt-12 border-t border-white/5">
            {[
              { label: 'Strategic Projects', value: '40+', icon: Code2 },
              { label: 'Years of Mastery', value: '5y+', icon: Cpu },
              { label: 'Global Uptime', value: '99.9%', icon: Globe },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center gap-3 text-[#c5a059]">
                  <span className="font-serif text-2xl font-light">{stat.value}</span>
                </div>
                <p className="text-[10px] font-sans text-[#f5f2ed]/30 uppercase tracking-[0.2em] font-medium">{stat.label}</p>
              </div>
            ))}
          </div> */}
        </motion.div>

        {/* Right Side: Elegant Visual */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative"
        >
          <div className="relative aspect-[4/5] max-w-[450px] mx-auto group">
            {/* Elegant Frame */}
            <div className="absolute -inset-4 border border-[#c5a059]/10 rounded-[40px] pointer-events-none transition-all duration-700 group-hover:border-[#c5a059]/30" />

            <div className="relative h-full w-full bg-[#0a0a0a] rounded-[32px] overflow-hidden shadow-2xl border border-white/5">
              <Image
                src={profile}
                alt="Inder Dev"
                fill
                className="object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />

              {/* Floating Label */}
              <div className="absolute bottom-8 left-8 right-8 p-8 rounded-2xl bg-[#050505]/40 backdrop-blur-xl border border-[#c5a059]/20">
                <p className="font-serif italic text-xl text-[#f5f2ed] mb-1">Inder Dev</p>
                <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-semibold">Principal Architect</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
