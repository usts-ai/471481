import React from 'react';
import { motion } from 'framer-motion';

const producers = [
  {
    name: 'Ferme des Collines',
    distance: '4,2 km',
    image:
      'https://images.pexels.com/photos/4219041/pexels-photo-4219041.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Légumes de saison', 'Paniers hebdomadaires'],
    highlight: 'Récolte du matin, zéro stockage long.',
  },
  {
    name: 'Verger de la Rivière',
    distance: '7,8 km',
    image:
      'https://images.pexels.com/photos/2690770/pexels-photo-2690770.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Fruits bio', 'Jus pressés'],
    highlight: 'Paniers surprise anti-gaspillage en fin de journée.',
  },
  {
    name: 'Collectif des Producteurs Urbains',
    distance: '3,1 km',
    image:
      'https://images.pexels.com/photos/3735150/pexels-photo-3735150.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Culture urbaine', 'Micro-fermes'],
    highlight: 'Production ultra-locale au cœur de la ville.',
  },
];

const ProducersGrid: React.FC = () => {
  return (
    <section
      id="producteurs"
      className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-300">
              Producteurs à impact
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
              Une sélection de producteurs locaux autour de vous.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-200 sm:text-base">
              Visualisez à quoi pourrait ressembler la mise en relation entre
              consommateurs et producteurs : fiches enrichies, photos immersives
              et informations clés pour décider en quelques secondes.
            </p>
          </div>
          <p className="max-w-xs text-xs text-slate-300 sm:text-sm">
            Ces cartes sont purement visuelles et basées sur des données
            fictives. Elles illustrent l&apos;expérience utilisateur cible sans
            aucune logique métier réelle.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {producers.map((producer, index) => (
            <motion.article
              key={producer.name}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <motion.img
                  src={producer.image}
                  alt={`Producteur local ${producer.name}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-slate-100">
                  <span className="rounded-full bg-slate-950/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-200">
                    Producteur vérifié
                  </span>
                  <span className="rounded-full bg-slate-950/70 px-2 py-1 text-[10px] text-slate-200">
                    {producer.distance}
                  </span>
                </div>
              </div>

              <div className="space-y-3 p-4">
                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {producer.name}
                </h3>
                <p className="text-xs text-slate-200 sm:text-sm">
                  {producer.highlight}
                </p>
                <div className="flex flex-wrap gap-1.5 text-[10px] sm:text-xs">
                  {producer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/5 px-2 py-1 text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-slate-950/80 px-4 py-3 text-[11px] text-slate-200">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wide text-slate-400">
                    Prochaine fenêtre anti-gaspillage
                  </span>
                  <span className="font-semibold text-emerald-300">
                    Ce soir · -30% sur les paniers restants
                  </span>
                </div>
                <button
                  type="button"
                  className="rounded-full bg-emerald-400/15 px-3 py-1 text-[10px] font-semibold text-emerald-200"
                >
                  Voir la fiche
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProducersGrid;
