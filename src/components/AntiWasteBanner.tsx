import React from 'react';
import { motion } from 'framer-motion';

const AntiWasteBanner: React.FC = () => {
  return (
    <section
      id="anti-gaspillage"
      className="mx-auto mt-4 w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl border border-emerald-400/40 bg-gradient-to-r from-emerald-500/20 via-emerald-400/10 to-sky-400/20 p-4 shadow-[0_24px_70px_rgba(16,185,129,0.6)] sm:p-6 lg:p-8"
      >
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-emerald-400/40 via-emerald-400/10 to-transparent opacity-60 sm:w-64" />
        <div className="relative z-10 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-3 sm:space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-100">
              Option anti-gaspillage
            </p>
            <h2 className="text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
              Donnez une deuxième vie aux produits invendus.
            </h2>
            <p className="max-w-xl text-sm text-emerald-50 sm:text-base">
              LocalFood permet aux producteurs d&apos;activer des campagnes
              anti-gaspillage à l&apos;approche des dates limites de consommation :
              remises automatiques, paniers surprise, alertes locales ciblées.
              Cette bannière illustre l&apos;univers visuel de cette fonctionnalité.
            </p>
            <div className="grid gap-3 text-xs text-emerald-50 sm:grid-cols-3 sm:text-sm">
              <div className="rounded-2xl bg-slate-950/40 p-3">
                <p className="text-[11px] uppercase tracking-wide text-emerald-200">
                  Produits sauvés (mock)
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  4,2 tonnes
                </p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 p-3">
                <p className="text-[11px] uppercase tracking-wide text-emerald-200">
                  Producteurs engagés
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  210 fermes
                </p>
              </div>
              <div className="rounded-2xl bg-slate-950/40 p-3">
                <p className="text-[11px] uppercase tracking-wide text-emerald-200">
                  Réduction moyenne
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  -28 %
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-2 flex justify-center lg:mt-0">
            <div className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-emerald-200/40 bg-slate-950/80 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
              <img
                src="https://images.pexels.com/photos/3735165/pexels-photo-3735165.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Paniers de fruits et légumes locaux mis en avant pour l&apos;anti-gaspillage"
                className="h-40 w-full object-cover opacity-90"
                loading="lazy"
              />
              <div className="space-y-3 p-3 text-[11px] text-emerald-50 sm:text-xs">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-semibold text-emerald-200">
                    Flash anti-gaspillage
                  </span>
                  <span className="text-[10px] text-emerald-100">Simulation</span>
                </div>
                <p className="font-semibold text-white">
                  Ce soir · -40 % sur les paniers &quot;cuisine créative&quot;.
                </p>
                <p className="text-emerald-100">
                  Campagne fictive générée pour illustrer la mécanique de mise en
                  avant au sein de LocalFood.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AntiWasteBanner;
