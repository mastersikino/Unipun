/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { HeroSlider } from './components/sections/HeroSlider';
import { Dashboard } from './components/sections/Dashboard';
import { Mission } from './components/sections/Mission';
import { About } from './pages/About';
import { Initiatives } from './pages/Initiatives';
import { Leadership } from './pages/Leadership';
import { Contact } from './pages/Contact';
import { GenericPage } from './pages/GenericPage';
import { Founder } from './pages/Founder';
import { Awards } from './pages/Awards';
import { Membership } from './pages/Membership';
import { Publication } from './pages/Publication';

import { News } from './pages/News';
import { Events } from './pages/Events';
import { Partnerships } from './pages/Partnerships';
import { Corporate } from './pages/Corporate';
import { Article } from './pages/Article';

import { NewsPreview } from './components/sections/NewsPreview';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { motion, useAnimation } from 'motion/react';
import { useLanguage } from './context/LanguageContext';

function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress (0 to 1) based on the first screen height
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const progress = Math.min(scrollY / windowHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <HeroSlider scrollProgress={scrollProgress} />
      {/* Content sections that scroll over the background */}
      <div className="relative z-10 bg-slate-50 shadow-[0_-40px_100px_rgba(248,250,252,1)]">
        {/* Subtle top border/glow where solid content meets 3D hero */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
        <Mission />
        <NewsPreview />
      </div>
    </>
  );
}

export default function App() {
  const { t, language } = useLanguage();
  const controls = useAnimation();

  useEffect(() => {
    controls.set({ opacity: 0.5 });
    controls.start({ opacity: 1, transition: { duration: 0.5, ease: "easeOut" } });
  }, [language, controls]);

  return (
    <motion.main animate={controls} className="relative bg-slate-50 min-h-screen font-sans selection:bg-secondary/30">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/mission" element={<div className="pt-24"><Mission /></div>} />
        <Route path="/dashboard" element={<div className="pt-24 bg-slate-50 min-h-screen"><Dashboard /></div>} />
        <Route path="/initiatives" element={<Initiatives />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Additional Dropdown Routes */}
        <Route path="/founder" element={<Founder />} />
        <Route path="/corporate" element={<Corporate />} />
        <Route path="/awards" element={<Awards />} />
        
        <Route path="/publication" element={<Publication />} />
        
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<Article />} />
        <Route path="/events" element={<Events />} />
        
        <Route path="/membership" element={<Membership />} />
        <Route path="/careers" element={<GenericPage title={t('nav.careers')} />} />
        
        <Route path="/partnerships" element={<Partnerships />} />
        <Route path="/sponsorship" element={<GenericPage title={t('nav.sponsorship', 'Sponsorship')} />} />
        
        <Route path="/donate" element={<GenericPage title={t('nav.donate')} />} />
      </Routes>
      <footer className="py-12 border-t border-slate-200 text-center relative z-10 bg-white">
        <p className="text-slate-500 text-sm" dangerouslySetInnerHTML={{__html: t('footer.rights').replace('{year}', new Date().getFullYear().toString()).replace('Canada.', 'Canada. <br class="md:hidden"/>')}} />
      </footer>
      <ScrollToTop />
    </motion.main>
  );
}
