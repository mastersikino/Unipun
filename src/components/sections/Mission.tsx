import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Megaphone, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function Mission() {
  const { language } = useLanguage();
  return (
    <section className="relative z-10 py-24 bg-slate-50 border-t border-slate-200">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-sm font-semibold mb-6">
                <Target size={16} />
                <span>{language === 'fr' ? 'Feuille de Route Stratégique' : 'Strategic Roadmap'}</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-slate-900 leading-tight">
                {language === 'fr' ? 'Renforcer les Nations par les ' : 'Empowering Nations through '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                  {language === 'fr' ? 'Droits Humains' : 'Human Rights'}
                </span>
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                {language === 'fr' 
                  ? "La Commission Internationale des Droits de l'Homme de l'UNIPHQ fonctionne de manière indépendante pour favoriser la diplomatie mondiale, administrer l'aide humanitaire et établir des cadres éthiques qui protègent les personnes vulnérables. Le Comité du Canada s'assure que ces normes universelles sont mises en œuvre efficacement à l'échelle nationale."
                  : "The UNIPHQ International Human Rights Commission operates independently to foster global diplomacy, administer humanitarian aid, and establish ethical frameworks that protect the vulnerable. The Canada Committee ensures these universal standards are effectively implemented on a national scale."}
              </p>
              
              <ul className="space-y-4">
                {[
                  language === 'fr' ? "Médiation Diplomatique & Résolution de Conflits" : "Diplomatic Mediation & Conflict Resolution",
                  language === 'fr' ? "Intégration des Objectifs de Développement Durable (ODD)" : "Sustainable Development Goals (SDGs) Integration",
                  language === 'fr' ? "Déploiement Transfrontalier de l'Aide Humanitaire" : "Cross-Border Humanitarian Aid Deployment"
                ].map((item, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Visual Cards */}
          <div className="flex-1 relative w-full">
            <div className="relative h-[500px] w-full">
              {/* Card 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 50, rotate: -5 }}
                whileInView={{ opacity: 1, y: 0, rotate: -3 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="absolute top-10 left-0 lg:left-10 w-3/4 bg-white border border-slate-200 rounded-3xl p-8 z-10 shadow-xl"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 border border-secondary/20">
                  <Megaphone className="text-secondary" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{language === 'fr' ? 'Plaidoyer & Politiques' : 'Advocacy & Policy'}</h3>
                <p className="text-sm text-slate-500">{language === 'fr' ? "Façonner la législation à l'échelle mondiale pour l'aligner sur le droit international humanitaire et les traités d'égalité." : "Shaping legislation globally to align with international humanitarian law and equality treaties."}</p>
              </motion.div>

              {/* Card 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 50, rotate: 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 3 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute bottom-10 right-0 w-3/4 bg-white border border-slate-200 rounded-3xl p-8 z-20 shadow-xl"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 border border-accent/20">
                  <Users className="text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{language === 'fr' ? 'Résilience Communautaire' : 'Community Resilience'}</h3>
                <p className="text-sm text-slate-500">{language === 'fr' ? 'Renforcer les capacités locales par le biais de programmes d\'éducation, d\'aide juridique et de développement des infrastructures.' : 'Building local capacity through education, legal aid, and infrastructure development programs.'}</p>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -z-10" />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
