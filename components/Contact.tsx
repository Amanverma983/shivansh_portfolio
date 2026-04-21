'use client';

import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail, MapPin, ExternalLink, Globe, Phone } from 'lucide-react';

const socials = [
  {
    name: 'LinkedIn',
    label: 'Professional Network',
    value: 'Shivansh',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/shivansh-b2o0r0n5',
    color: '#0077B5',
  },
  {
    name: 'X (Twitter)',
    label: 'Social Profile',
    value: '@Shivanxh__',
    icon: Twitter,
    href: 'https://x.com/Shivanxh__',
    color: '#000000',
  },
  {
    name: 'GitHub',
    label: 'Code Repository',
    value: 'shivansh',
    icon: Github,
    href: 'https://github.com/shivansh858',
    color: '#333',
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-32 px-4 relative overflow-hidden bg-[#050505]">
      {/* Royal Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl aspect-square bg-[#0ea5e9]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-24 relative z-10">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[11px] tracking-[0.4em] text-[#0ea5e9] uppercase font-semibold"
          >
            Direct Channels
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-[#f5f2ed]"
          >
            ESTABLISH <span className="italic text-[#0ea5e9]">CONNECTION</span>
          </motion.h2>
          <p className="text-[#f5f2ed]/50 font-serif italic text-xl max-w-2xl mx-auto leading-relaxed">
            For inquiries regarding strategic collaborations or high-priority projects, please reach out through my verified digital channels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {socials.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative block"
            >
              <div className="absolute inset-0 bg-[#0a0a0a] rounded-[32px] border border-white/5 group-hover:border-[#0ea5e9]/30 transition-all duration-700 shadow-2xl" />
              
              <div className="relative p-12 space-y-10 text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-[#0ea5e9]/5 border border-[#0ea5e9]/10 flex items-center justify-center group-hover:bg-[#0ea5e9]/10 group-hover:border-[#0ea5e9]/40 transition-all duration-500">
                  <social.icon className="w-10 h-10 text-[#0ea5e9]" />
                </div>

                <div className="space-y-4">
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#0ea5e9] font-bold">{social.label}</p>
                  <h3 className="text-3xl font-serif font-light text-[#f5f2ed]">{social.name}</h3>
                  <p className="text-[#f5f2ed]/40 font-sans text-sm">{social.value}</p>
                </div>

                <div className="pt-6 flex items-center justify-center gap-3 text-[#0ea5e9]/40 group-hover:text-[#0ea5e9] transition-colors duration-500">
                  <span className="font-sans text-[10px] uppercase tracking-widest font-bold">Visit Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Secondary Info */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 pt-12">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-white/5 flex items-center justify-center group-hover:border-[#0ea5e9]/30 transition-all duration-500">
              <Mail className="w-5 h-5 text-[#0ea5e9]/60" />
            </div>
            <div className="text-left">
              <p className="font-sans text-[9px] uppercase tracking-widest text-[#f5f2ed]/20 font-bold">Official Email</p>
              <p className="text-[#f5f2ed]/60 font-serif italic text-sm">connectwithshivansh@zohomail.in</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-white/5 flex items-center justify-center group-hover:border-[#0ea5e9]/30 transition-all duration-500">
              <Phone className="w-5 h-5 text-[#0ea5e9]/60" />
            </div>
            <div className="text-left">
              <p className="font-sans text-[9px] uppercase tracking-widest text-[#f5f2ed]/20 font-bold">Phone</p>
              <p className="text-[#f5f2ed]/60 font-serif italic">+91-7302330650</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-[#0a0a0a] border border-white/5 flex items-center justify-center group-hover:border-[#0ea5e9]/30 transition-all duration-500">
              <MapPin className="w-5 h-5 text-[#0ea5e9]/60" />
            </div>
            <div className="text-left">
              <p className="font-sans text-[9px] uppercase tracking-widest text-[#f5f2ed]/20 font-bold">Current Base</p>
              <p className="text-[#f5f2ed]/60 font-serif italic">Noida, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

