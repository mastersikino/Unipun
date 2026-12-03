import React from 'react';
import { motion } from 'motion/react';
import { Globe, Heart, Shield, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Initiatives() {
  const { language } = useLanguage();

  const initiatives = [
    {
      title: language === 'fr' ? 'Accès Mondial à l\'Éducation' : "Global Education Access",
      desc: language === 'fr' 
        ? "Fournir un accès équitable à une éducation de qualité dans les pays en développement grâce à un soutien aux infrastructures locales."
        : "Providing equitable access to quality education in developing nations through localized infrastructure support.",
      icon: <BookOpen className="w-8 h-8 text-accent" />
    },
    {
      title: language === 'fr' ? 'Résolution de Conflits & Médiation' : "Conflict Resolution & Mediation",
      desc: language === 'fr'
        ? "Interventions diplomatiques et efforts de maintien de la paix dans les régions instables pour assurer la sécurité des civils."
        : "Diplomatic interventions and peacekeeping efforts in volatile regions to ensure civilian safety.",
      icon: <Shield className="w-8 h-8 text-accent" />
    },
    {
      title: language === 'fr' ? 'Aide Humanitaire' : "Humanitarian Relief",
      desc: language === 'fr'
        ? "Déploiement rapide de fournitures médicales, de nourriture et de ressources essentielles lors de catastrophes naturelles ou de crises."
        : "Rapid deployment of medical supplies, food, and essential resources during natural disasters or crises.",
      icon: <Heart className="w-8 h-8 text-accent" />
    },
    {
      title: language === 'fr' ? 'Mise en Œuvre des ODD' : "SDGs Implementation",
      desc: language === 'fr'
        ? "En partenariat avec le Pacte Mondial de l'ONU pour accélérer les Objectifs de Développement Durable d'ici 2030."
        : "Partnering with the UN Global Compact to accelerate the 2030 Sustainable Development Goals.",
      icon: <Globe className="w-8 h-8 text-accent" />
    }
  ];

  return (
    <div className="pt-48 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            {language === 'fr' ? 'Initiatives Stratégiques' : 'Strategic Initiatives'}
          </h1>
          <p className="text-slate-600 text-lg">
            {language === 'fr'
              ? 'Nos programmes complets sont conçus pour créer un impact durable à long terme dans de multiples secteurs humanitaires à l\'échelle mondiale.'
              : 'Our comprehensive programs are designed to create sustainable, long-term impact across multiple humanitarian sectors globally.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {initiatives.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-200 p-8 rounded-2xl hover:bg-slate-50 transition-colors"
            >
              <div className="mb-6 p-4 bg-white/50 inline-block rounded-xl border border-slate-200">
                {item.icon}
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
