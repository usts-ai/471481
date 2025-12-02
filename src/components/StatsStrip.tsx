import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    label: 'Temps moyen entre la récolte et le retrait',
    value: '6 h',
  },
  {
    label: 'Part de produits en circuit court',
    value: '92 %',
  },
  {
    label: 'Satisfaction utilisateur simulée',
    value: '4,9 / 5',
  },
];

const StatsStrip: React.FC = () => {
  return (
    <section className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-3 rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-xs text-slate-100 shadow-[0_18px_50px_rgba(0,0,0,0.75)] sm:grid-cols-3 sm:px-4 sm:py-3 sm:text-sm"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between gap-4 rounded-xl bg-white/5 px-3 py-2"
          >
            <p className="max-w-[70%] text-[11px] text-slate-200 sm:text-xs">
              {stat.label}
            </p>
            <p className="text-sm font-semibold text-emerald-300 sm:text-base">
              {stat.value}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default StatsStrip;
