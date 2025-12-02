import React from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '#decouverte', label: 'Découvrir LocalFood' },
  { href: '#producteurs', label: 'Producteurs proches' },
  { href: '#carte', label: 'Carte interactive' },
  { href: '#anti-gaspillage', label: 'Anti-gaspillage' },
];

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <motion.a
          href="#decouverte"
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-400/20">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-300 to-sky-400 opacity-70" />
            <span className="relative text-xs font-semibold tracking-wide text-slate-950">
              LF
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              LocalFood
            </span>
            <span className="text-xs text-slate-300">
              Marché local, impact global
            </span>
          </div>
        </motion.a>

        <nav className="hidden items-center gap-6 text-xs sm:flex md:text-sm">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative overflow-hidden text-slate-200 transition-colors hover:text-emerald-300"
              whileHover={{ y: -1 }}
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-emerald-300 via-sky-400 to-emerald-400 transition-transform duration-300 group-hover:scale-x-100" />
            </motion.a>
          ))}
        </nav>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="hidden items-center rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-emerald-300 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 sm:inline-flex md:text-sm"
        >
          Explorer les paniers près de moi
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-100 shadow-lg shadow-black/40 sm:hidden"
        >
          Menu
        </motion.button>
      </div>
    </header>
  );
};

export default Header;
