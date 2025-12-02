import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-300 to-sky-400 text-xs font-semibold text-slate-950">
              LF
            </div>
            <div className="flex flex-col text-xs text-slate-300 sm:text-sm">
              <span className="font-semibold text-slate-100">LocalFood</span>
              <span>Marketplace locale en circuit court (démo visuelle).</span>
            </div>
          </div>
          <p className="max-w-md text-xs text-slate-400 sm:text-sm">
            Cette interface est une démonstration purement front-end, sans
            connexion à un véritable backend ni traitement de données réelles.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-xs sm:flex-row sm:items-center sm:gap-6 sm:text-sm">
          <div className="flex gap-4 text-slate-300">
            <a
              href="/mentions-legales"
              className="relative overflow-hidden text-slate-300 transition-colors hover:text-emerald-300"
            >
              Mentions légales
            </a>
            <a
              href="/confidentialite"
              className="relative overflow-hidden text-slate-300 transition-colors hover:text-emerald-300"
            >
              Politique de confidentialité
            </a>
          </div>
          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[11px] font-semibold text-slate-100"
            >
              in
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[11px] font-semibold text-slate-100"
            >
              ig
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[11px] font-semibold text-slate-100"
            >
              fb
            </motion.a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 bg-slate-950/95 py-3 text-center text-[11px] text-slate-500 sm:text-xs">
        Interface fictive créée pour illustrer l&apos;expérience utilisateur de
        LocalFood.
      </div>
    </footer>
  );
};

export default Footer;
