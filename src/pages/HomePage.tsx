import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import SearchSection from '../components/SearchSection';
import ProducersGrid from '../components/ProducersGrid';
import MapShowcase from '../components/MapShowcase';
import AntiWasteBanner from '../components/AntiWasteBanner';
import StatsStrip from '../components/StatsStrip';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white overflow-hidden">
      <Header />
      <main className="flex-1 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10"
        >
          <HeroSection />
          <StatsStrip />
          <SearchSection />
          <ProducersGrid />
          <MapShowcase />
          <AntiWasteBanner />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 opacity-60"
        >
          <div
            className="absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, #40E0D0 0%, transparent 60%)',
            }}
          />
          <div
            className="absolute top-10 right-[-6rem] h-[26rem] w-[26rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 70% 30%, #007BFF 0%, transparent 60%)',
            }}
          />
          <div
            className="absolute bottom-[-10rem] left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 50% 70%, #7B1FA2 0%, transparent 60%)',
            }}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
