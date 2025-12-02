import React from 'react';
import { motion } from 'framer-motion';

const SearchSection: React.FC = () => {
  return (
    <section
      id="recherche"
      className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-lg sm:p-6 lg:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-300">
              Recherche immersive
            </p>
            <h2 className="text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
              Recherchez en un geste les paniers les plus proches de vous.
            </h2>
            <p className="text-sm text-slate-200 sm:text-base">
              Simulez une recherche intelligente avec auto-complétion, tri par
              distance, types de produits et options anti-gaspillage. Aucune
              donnée n&apos;est réellement envoyée : tout est mocké pour la démo.
            </p>
          </div>

          <div className="mt-4 w-full max-w-md lg:mt-0">
            <div className="space-y-3 rounded-2xl bg-slate-950/80 p-3 shadow-inner">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-slate-300 sm:text-sm">
                  <div className="text-[10px] uppercase tracking-wide text-slate-400">
                    Produits
                  </div>
                  <div className="mt-0.5 text-slate-100">
                    Fraises, oeufs bio, paniers de saison...
                  </div>
                </div>
                <div className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-slate-300 sm:text-sm">
                  <div className="text-[10px] uppercase tracking-wide text-slate-400">
                    Localisation
                  </div>
                  <div className="mt-0.5 text-slate-100">Autour de Lyon (10 km)</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-[10px] sm:text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Paniers anti-gaspillage
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-slate-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  Moins de 5 km
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-slate-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  Retrait ce soir
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-1 space-y-2 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-3 text-xs text-slate-100 sm:text-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-emerald-200">
                      Résultats mockés autour de vous
                    </p>
                    <p className="text-[11px] text-slate-300 sm:text-xs">
                      12 producteurs trouvés dans un rayon de 8 km.
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-semibold text-emerald-200">
                    Vue instantanée
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] sm:text-xs">
                  <div className="rounded-xl bg-slate-900/80 p-2">
                    <p className="text-slate-300">Temps moyen de retrait</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                      7 min
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-900/80 p-2">
                    <p className="text-slate-300">Produits sauvés aujourd&apos;hui</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                      184 kg
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SearchSection;
