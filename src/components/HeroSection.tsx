import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section
      id="decouverte"
      className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pt-20"
    >
      <div className="relative z-10 flex-1 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-200 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          LocalFood relie consommateurs et producteurs engagés en circuit court.
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.9, ease: 'easeOut' }}
          className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Achetez local, mangez frais,
          <span className="bg-gradient-to-r from-emerald-300 via-sky-300 to-emerald-200 bg-clip-text text-transparent">
            {' '}
            soutenez vos producteurs.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-xl text-sm text-slate-200 sm:text-base"
        >
          LocalFood est une marketplace locale qui vous connecte en quelques secondes
          aux producteurs de proximité. Choisissez des paniers ultra-frais,
          récupérez-les en point de collecte ou faites-vous livrer en circuit court,
          tout en réduisant le gaspillage alimentaire.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97, y: 0 }}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/30"
          >
            Trouver des produits près de moi
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97, y: 0 }}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 shadow-lg shadow-black/40"
          >
            Découvrir l&apos;expérience producteur
          </motion.button>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid max-w-xl grid-cols-2 gap-4 text-xs sm:grid-cols-3 sm:text-sm"
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
            <dt className="text-slate-300">Producteurs vérifiés</dt>
            <dd className="mt-1 text-lg font-semibold text-emerald-300">+320</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
            <dt className="text-slate-300">Produits saisonniers</dt>
            <dd className="mt-1 text-lg font-semibold text-emerald-300">4 500</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
            <dt className="text-slate-300">Émissions économisées</dt>
            <dd className="mt-1 text-lg font-semibold text-emerald-300">-32%</dd>
          </div>
        </motion.dl>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, x: 0, y: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
        className="relative flex flex-1 items-center justify-center"
      >
        <div className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-gradient-to-b from-emerald-400/15 via-slate-900 to-slate-950 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:p-5">
          <div className="mb-3 flex items-center justify-between text-[10px] font-medium text-slate-300">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Vue consommateur
            </span>
            <span className="rounded-full bg-white/5 px-2 py-1 text-[9px] uppercase tracking-wide text-emerald-200">
              Temps réel
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-slate-900/80">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 via-teal-300/10 to-sky-400/10" />
            <div className="relative flex flex-col gap-4 p-4">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/20">
                  <img
                    src="https://images.pexels.com/photos/6404971/pexels-photo-6404971.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Producteur local présentant un panier de légumes frais"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-50">
                    Paniers de saison &quot;Ferme des Collines&quot;
                  </p>
                  <p className="mt-1 text-[11px] text-slate-200">
                    À 4 km de chez vous · Retrait vendredi et samedi · Label
                    agriculture biologique.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-[10px] font-semibold text-emerald-200">
                  -25% anti-gaspillage
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-100">
                <div className="rounded-xl bg-slate-950/60 p-2">
                  <p className="text-[10px] text-slate-300">Fruits et légumes</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-300">
                    18 paniers
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-200">
                    Dès 12 €
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/60 p-2">
                  <p className="text-[10px] text-slate-300">Proximité</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-300">
                    4,2 km
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-200">
                    Impact CO₂ optimisé
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/60 p-2">
                  <p className="text-[10px] text-slate-300">Disponibilité</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-300">
                    2 créneaux
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-200">
                    Retrait ou livraison
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 rounded-xl bg-slate-950/60 p-3 text-[11px] text-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Indice fraîcheur</span>
                  <span className="font-semibold text-emerald-300">98%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-800">
                  <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-emerald-300 via-sky-300 to-emerald-200" />
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Récolté il y a 6 h</span>
                  <span>Prochaine mise à jour dans 2 h</span>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-3 grid grid-cols-2 gap-3 text-[10px] text-slate-100 sm:text-xs"
          >
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-3">
              <p className="font-semibold text-emerald-200">
                Vue producteur simplifiée
              </p>
              <p className="mt-1 text-[10px] text-emerald-50 sm:text-xs">
                Gérez vos stocks, vos créneaux et vos paniers anti-gaspillage en
                temps réel depuis une interface ultra-intuitive.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="font-semibold text-slate-100">
                Données en temps réel
              </p>
              <p className="mt-1 text-[10px] text-slate-200 sm:text-xs">
                LocalFood s&apos;adapte automatiquement aux volumes disponibles
                pour limiter le gaspillage et proposer des prix justes.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
