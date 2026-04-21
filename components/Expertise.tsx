'use client';

import { motion } from 'motion/react';
import { Layout, Server, Globe, Zap, Cpu, Code2 } from 'lucide-react';

const services = [
  {
    title: 'Artificial Intelligence',
    icon: Cpu,
    desc: 'Engineering neural networks and deep learning models to architect intelligent, autonomous systems.',
    color: '#0ea5e9',
  },
  {
    title: 'n8n Automation',
    icon: Zap,
    desc: 'Designing sophisticated workflow automations to synchronize complex digital ecosystems seamlessly.',
    color: '#0ea5e9',
  },
  {
    title: 'MERN Stack Mastery',
    icon: Server,
    desc: 'Crafting high-performance full-stack architectures with MongoDB, Express, React, and Node.js.',
    color: '#0ea5e9',
  },
  {
    title: 'Frontend Artistry',
    icon: Layout,
    desc: 'Composing elegant, responsive user interfaces with a focus on prestige and user experience.',
    color: '#0ea5e9',
  },
  {
    title: 'Static Architectures',
    icon: Globe,
    desc: 'Developing lightning-fast, SEO-optimized digital presences with modern web standards.',
    color: '#0ea5e9',
  },
  {
    title: 'Python Engineering',
    icon: Code2,
    desc: 'Harnessing the power of Python for advanced data science and backend logic implementation.',
    color: '#0ea5e9',
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="py-32 px-4 relative bg-[#050505] overflow-hidden">
      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, 50, 0], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-40 left-[10%] w-72 h-72 bg-[#0ea5e9]/10 blur-[100px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, -50, 0], x: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-40 right-[10%] w-96 h-96 bg-[#1e3a8a]/10 blur-[120px] rounded-full pointer-events-none"
      />

      <div className="max-w-6xl mx-auto space-y-20 relative z-10">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[11px] tracking-[0.4em] text-[#0ea5e9] uppercase font-semibold"
          >
            Distinguished Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-[#f5f2ed]"
          >
            TECHNICAL <span className="italic text-[#0ea5e9]">MASTERY</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              {/* Card Background with Royal Glow */}
              <div className="absolute inset-0 bg-[#0a0a0a] rounded-[32px] border border-white/5 group-hover:border-[#0ea5e9]/20 transition-all duration-700 shadow-2xl" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_50%_0%,rgba(14, 165, 233,0.05),transparent_70%)] rounded-[32px]" />

              <div className="relative p-12 space-y-10">
                <div className="w-20 h-20 rounded-2xl bg-[#0ea5e9]/5 border border-[#0ea5e9]/10 flex items-center justify-center group-hover:bg-[#0ea5e9]/10 group-hover:border-[#0ea5e9]/30 transition-all duration-500">
                  <service.icon className="w-10 h-10 text-[#0ea5e9] group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="space-y-6">
                  <h3 className="text-3xl font-serif font-light text-[#f5f2ed] group-hover:text-[#0ea5e9] transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-[#f5f2ed]/50 font-sans leading-relaxed text-sm">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/5 group-hover:bg-[#0ea5e9]/20 transition-colors" />
                  <span className="font-sans text-[9px] tracking-[0.3em] text-[#f5f2ed]/20 group-hover:text-[#0ea5e9]/40 uppercase font-bold">Service {i + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

