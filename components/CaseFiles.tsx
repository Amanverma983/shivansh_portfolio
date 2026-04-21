'use client';

import { motion } from 'motion/react';
import { ExternalLink, ArrowRight, Code2, Search, Github } from 'lucide-react';
import Image from 'next/image';

import Advocate from "images/Advocate.png"
import Farmer from "images/Friendly-farmer.png"
import Printable from "images/Printable.png"

const projects = [
  {
    title: 'Advocate',
    category: 'Full-Stack Dev',
    tech: ['React', 'Stripe', 'Tailwind'],
    image: Advocate,
    desc: 'A Professional Advocate Dashboard. You can know about your right. Group Of Certified Law Professionals',
    extractLink: "https://advocate-pink.vercel.app/"
  },
  {
    title: 'Freindly Farmer',
    category: 'Data Visualization',
    tech: ['React', 'D3.js', 'Supabase'],
    image: Farmer,
    desc: 'Transparent, tamper-proof agri-supply chain records with trust and traceability.',
    extractLink: "https://friendly-farmer.vercel.app/"
  },
  {
    title: 'Printable Store',
    category: 'Full-Stack Dev',
    tech: ['React', 'Node.js', 'Socket.io'],
    image: Printable,
    desc: 'Preserve Your Precious Moments with Elegance',
    extractLink: "https://wedding-album-store.vercel.app/"
  },
];

export function CaseFiles() {
  return (
    <section id="cases" className="py-32 px-4 bg-[#050505] relative overflow-hidden">
      {/* Royal Ambient Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[700px] h-[700px] bg-[#0ea5e9]/10 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-[10%] w-40 h-40 border border-[#0ea5e9]/20 rounded-full pointer-events-none shadow-[0_0_30px_rgba(14, 165, 233,0.1)]"
      />
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-40 left-[5%] w-56 h-56 border border-[#0ea5e9]/10 rounded-full pointer-events-none shadow-[0_0_40px_rgba(14, 165, 233,0.05)]"
      />

      <div className="max-w-6xl mx-auto space-y-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-sans text-[11px] tracking-[0.4em] text-[#0ea5e9] uppercase font-semibold flex items-center gap-4"
            >
              <Code2 className="w-4 h-4" />
              Strategic Portfolio
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif font-light text-[#f5f2ed]"
            >
              FEATURED <span className="italic text-[#0ea5e9]">PROJECTS</span>
            </motion.h2>
          </div>

          <div className="flex items-center gap-6 bg-[#0a0a0a] border border-white/5 rounded-2xl p-4 pr-10 shadow-2xl">
            <div className="w-14 h-14 rounded-xl bg-[#0ea5e9]/5 flex items-center justify-center border border-[#0ea5e9]/10">
              <Search className="w-6 h-6 text-[#0ea5e9]" />
            </div>
            <div className="space-y-1">
              <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#f5f2ed]/20 font-bold">System Status</p>
              <p className="font-serif italic text-sm text-[#f5f2ed]/60 tracking-wide">Scanning Repository...</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative bg-[#0a0a0a] border border-white/5 rounded-[40px] overflow-hidden hover:border-[#0ea5e9]/20 transition-all duration-700 shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90" />
                
                <div className="absolute top-8 left-8">
                  <span className="px-5 py-2.5 rounded-full bg-[#050505]/60 backdrop-blur-md border border-[#0ea5e9]/20 font-sans text-[10px] tracking-[0.2em] uppercase text-[#0ea5e9] font-bold">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-12 space-y-10">
                <div className="space-y-6">
                  <h3 className="text-3xl font-serif font-light text-[#f5f2ed] group-hover:text-[#0ea5e9] transition-colors duration-500">
                    {project.title}
                  </h3>
                  <p className="text-[#f5f2ed]/50 font-sans leading-relaxed text-sm">
                    {project.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map((t) => (
                    <span key={t} className="px-4 py-1.5 rounded-full bg-[#0ea5e9]/5 border border-[#0ea5e9]/10 text-[9px] font-sans font-bold uppercase tracking-widest text-[#0ea5e9]/60 group-hover:text-[#0ea5e9] transition-colors">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-10 border-t border-white/5">
                  <div className="flex gap-5">
                    {/* <motion.a
                      href="#"
                      whileHover={{ y: -5, color: '#0ea5e9' }}
                      className="w-14 h-14 rounded-full bg-[#050505] border border-white/5 flex items-center justify-center text-[#f5f2ed]/20 hover:border-[#0ea5e9]/30 transition-all duration-500"
                    >
                      <Github className="w-5 h-5" />
                    </motion.a> */}
                    <motion.a
                      href={project.extractLink}
                      target='blank'
                      whileHover={{ y: -5, color: '#0ea5e9' }}
                      className="w-14 h-14 rounded-full bg-[#050505] border border-white/5 flex items-center justify-center text-[#f5f2ed]/20 hover:border-[#0ea5e9]/30 transition-all duration-500"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  </div>
                  <motion.button
                    whileHover={{ x: 5, color: '#0ea5e9' }}
                    className="flex items-center gap-3 font-sans text-[10px] tracking-[0.2em] uppercase text-[#f5f2ed]/20 font-bold hover:text-[#0ea5e9] transition-colors"
                  >
                    Details
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center pt-12">
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: '#0ea5e9', color: '#050505' }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-6 px-12 py-6 rounded-full border border-[#0ea5e9] text-[#0ea5e9] font-sans font-bold text-xs tracking-[0.2em] uppercase transition-all duration-500"
          >
            Explore Full Archive
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}

