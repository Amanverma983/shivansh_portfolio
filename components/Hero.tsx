'use client';

import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Twitter, Globe, Code2, Cpu } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-24 px-4 relative overflow-hidden bg-[#050505]">
      {/* Royal Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#0ea5e9]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#1e3a8a]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[15%] right-[15%] w-32 h-32 border border-[#0ea5e9]/20 rounded-full pointer-events-none shadow-[0_0_30px_rgba(14, 165, 233,0.1)]"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[20%] left-[10%] w-40 h-40 border border-[#0ea5e9]/15 rounded-full pointer-events-none shadow-[0_0_40px_rgba(14, 165, 233,0.05)]"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-white/[0.03] rounded-full pointer-events-none"
      />

      <div className="max-w-4xl w-full mx-auto relative z-10">
        {/* Left Side: Text & Identity */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9] animate-pulse" />
            <span className="font-sans text-[11px] tracking-[0.2em] text-[#0ea5e9] uppercase font-medium">Available for Strategic Partnerships</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-7xl md:text-9xl font-serif font-light leading-[0.85] tracking-tight text-[#f5f2ed]">
              SHIV<span className="italic font-normal text-[#0ea5e9]">ANSH</span>
            </h1>
            <p className="text-lg md:text-xl text-[#f5f2ed]/60 font-serif italic max-w-lg leading-relaxed">
              I’m a Computer Science undergraduate specializing in AI and Machine Learning, based in Noida. I work extensively with Python and data science tools to develop impactful solutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <motion.a
              href="#cases"
              whileHover={{ scale: 1.02, backgroundColor: '#0ea5e9', color: '#050505' }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 border border-[#0ea5e9] text-[#0ea5e9] rounded-full font-sans font-semibold text-sm tracking-widest uppercase flex items-center gap-4 transition-all duration-500"
            >
              Explore Portfolio
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: 'https://github.com/shivansh858' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/shivansh-b2o0r0n5' },
                { icon: Twitter, href: 'https://x.com/Shivanxh__' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, color: '#0ea5e9' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 border border-white/5 rounded-full flex items-center justify-center text-[#f5f2ed]/40 hover:border-[#0ea5e9]/30 transition-all duration-500"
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
                <div className="flex items-center gap-3 text-[#0ea5e9]">
                  <span className="font-serif text-2xl font-light">{stat.value}</span>
                </div>
                <p className="text-[10px] font-sans text-[#f5f2ed]/30 uppercase tracking-[0.2em] font-medium">{stat.label}</p>
              </div>
            ))}
          </div> */}
        </motion.div>


      </div>
    </section>
  );
}

