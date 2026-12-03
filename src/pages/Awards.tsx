import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const awards = [
  { id: 1, src: '/realcertification.jpg', alt: 'Certification 1' },
  { id: 2, src: '/certification2.jpg', alt: 'Certification 2' },
  { id: 3, src: '/certification3.png', alt: 'Certification 3' },
  { id: 4, src: '/Award.png', alt: 'USIDHR Award' },
  { id: 5, src: '/award1.jpg', alt: 'Global Recognition Award 1' },
  { id: 6, src: '/award2.jpg', alt: 'Global Recognition Award 2' },
];

export function Awards() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="w-20 h-20 bg-[#004fb0]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-[#004fb0]" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            {language === 'fr' ? 'Prix & Reconnaissance Mondiale' : 'Award & Global Recognition'}
          </h1>
          <div className="w-24 h-1 bg-[#004fb0] rounded-full mx-auto mb-8"></div>
          <p className="text-slate-600 text-lg">
            {language === 'fr'
              ? 'Célébration de notre impact mondial et de la reconnaissance que nous avons reçue d\'organisations estimées du monde entier.'
              : 'Celebrating our global impact and the recognition we have received from esteemed organizations worldwide.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {awards.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group rounded-3xl overflow-hidden bg-white shadow-lg border border-slate-200"
            >
              <div className="relative aspect-auto min-h-[400px] flex items-center justify-center p-4">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="max-w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
