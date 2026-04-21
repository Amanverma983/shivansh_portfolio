'use client';

import { motion } from 'motion/react';
import { Code2, Briefcase, User, Cpu, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

const navItems = [
  { name: 'About', icon: User, href: '#hero' },
  { name: 'Services', icon: Cpu, href: '#expertise' },
  { name: 'Projects', icon: Briefcase, href: '#cases' },
  { name: 'Stack', icon: Code2, href: '#skills' },
  { name: 'Contact', icon: Mail, href: '#contact' },
];

export function Navbar() {
  const [active, setActive] = useState('About');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4"
    >
      <div className={`flex items-center gap-1 p-1.5 rounded-full border border-white/5 backdrop-blur-2xl transition-all duration-700 ${scrolled ? 'bg-[#050505]/80 shadow-2xl border-[#0ea5e9]/10' : 'bg-white/5'}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setActive(item.name)}
            className={`relative flex items-center gap-2 px-6 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-500 group ${
              active === item.name ? 'text-[#0ea5e9]' : 'text-[#f5f2ed]/40 hover:text-[#f5f2ed]'
            }`}
          >
            {active === item.name && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-[#0ea5e9]/5 rounded-full border border-[#0ea5e9]/20"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <item.icon className="w-3.5 h-3.5" />
            <span className="hidden md:block font-sans">{item.name}</span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}

