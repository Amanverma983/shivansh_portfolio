'use client';

import { motion } from 'motion/react';
import { 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Smartphone, 
  Globe, 
  Cpu, 
  Zap,
  Layers,
  Wind,
  Box,
  Cloud
} from 'lucide-react';

const skills = [
  { name: 'React.js', icon: Layout, color: '#c5a059' },
  { name: 'Redux.js', icon: Zap, color: '#c5a059' },
  { name: 'JavaScript', icon: Code2, color: '#c5a059' },
  { name: 'Python', icon: Cpu, color: '#c5a059' },
  { name: 'n8n', icon: Zap, color: '#c5a059' },
  { name: 'Node.js', icon: Server, color: '#c5a059' },
  { name: 'MongoDB', icon: Database, color: '#c5a059' },
  { name: 'Next.js', icon: Zap, color: '#c5a059' },
  { name: 'TypeScript', icon: Code2, color: '#c5a059' },
  { name: 'Tailwind', icon: Wind, color: '#c5a059' },
  { name: 'Docker', icon: Box, color: '#c5a059' },
  { name: 'Cloud', icon: Globe, color: '#c5a059' },
];

export function Skills() {
  return (
    <section id="skills" className="py-32 px-4 relative overflow-hidden bg-[#050505]">
      {/* Floating Elements */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-[#c5a059]/10 rounded-full pointer-events-none"
      />
      
      <div className="max-w-6xl mx-auto space-y-20 relative z-10">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[11px] tracking-[0.4em] text-[#c5a059] uppercase font-semibold"
          >
            Technical Arsenal
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-[#f5f2ed]"
          >
            TECH <span className="italic text-[#c5a059]">STACK</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ 
                y: -8, 
                backgroundColor: 'rgba(197,160,89,0.05)', 
                borderColor: 'rgba(197,160,89,0.2)',
              }}
              className="p-10 rounded-[24px] bg-[#0a0a0a] border border-white/5 flex flex-col items-center justify-center gap-6 group transition-all duration-500"
            >
              <div className="relative">
                <div className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-[#c5a059]" />
                <skill.icon className="w-10 h-10 text-[#c5a059]/60 group-hover:text-[#c5a059] group-hover:scale-110 transition-all duration-500" />
              </div>
              <span className="font-sans text-[10px] text-[#f5f2ed]/30 uppercase tracking-[0.2em] group-hover:text-[#c5a059] transition-colors duration-500 font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
