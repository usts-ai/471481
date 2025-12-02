import React from 'react';
import { motion } from 'framer-motion';

const MapShowcase: React.FC = () => {
  return (
    <section
      id="carte"
      className="mx-auto mt-12 w-full max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-[0_26px_70px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/15 via-slate-900/60 to-sky-400/10" />
          <div className="relative flex flex-col gap-3 p-4 sm:p-6">
            <div className="flex items-center justify-between text-[11px] text-slate-200 sm:text-xs">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Vue carte mockée
              </span>
              <span className="rounded-full bg-slate-950/60 px-2 py-1 text-[10px] text-slate-300">
                Pas de géolocalisation réelle
              </span>
            </div>

            <div className="relative mt-2 h-64 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 sm:h-72 lg:h-80">
              <img
                src="https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Vue aérienne d&apos;une ville avec espaces verts pour illustrer la carte locale"
                className="h-full w-full object-cover opacity-80"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-10 top-10 h-24 w-24 rounded-3xl border border-emerald-300/60 bg-slate-950/70 shadow-lg shadow-emerald-500/40" />
                <div className="absolute left-24 bottom-12 h-16 w-28 rounded-3xl border border-emerald-300/40 bg-slate-950/70 shadow-lg shadow-emerald-400/30" />
                <div className="absolute right-10 top-16 h-20 w-20 rounded-3xl border border-sky-300/60 bg-slate-950/70 shadow-lg shadow-sky-500/30" />
              </div>

              <div className="absolute inset-x-4 bottom-4 space-y-2 rounded-2xl bg-slate-950/80 p-3 text-[11px] text-slate-100 sm:text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-emerald-200">
                    Simulation : producteurs à moins de 10 km
                  </span>
                  <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-200">
                    Filtrage temps réel mocké
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[10px] sm:text-xs">
                  <div className="rounded-xl bg-slate-900/80 p-2">
                    <p className="text-slate-300">Producteurs affichés</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                      12 / 24
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-900/80 p-2">
                    <p className="text-slate-300">Promotions actives</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                      6 spots
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-900/80 p-2">
                    <p className="text-slate-300">Zone couverte</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                      18 km²
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:space-y-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-300">
              Carte interactive
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
              Visualisez instantanément les producteurs autour de vous.
            </h2>
          </div>
          <p className="text-sm text-slate-200 sm:text-base">
            LocalFood intègre une carte interactive (Google Maps ou Mapbox) pour
            superposer en temps réel producteurs, paniers disponibles, créneaux
            de retrait et promotions anti-gaspillage. Dans cette démo, tout est
            simulé mais la dynamique utilisateur est déjà là.
          </p>
          <div className="grid gap-3 text-xs text-slate-200 sm:grid-cols-2 sm:text-sm">
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-3">
              <p className="font-semibold text-emerald-200">
                Parcours consommateur guidé
              </p>
              <p className="mt-1 text-slate-200">
                L&apos;utilisateur explore la carte, affine ses filtres et ouvre la
                fiche détaillée d&apos;un producteur en un clic.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-3">
              <p className="font-semibold text-emerald-200">
                Vue producteur optimisée
              </p>
              <p className="mt-1 text-slate-200">
                Les producteurs visualisent les zones de forte demande et
                ajustent leurs promotions anti-gaspillage en conséquence.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MapShowcase;
