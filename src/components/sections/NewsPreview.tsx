import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import { newsArticles } from '../../data/newsData';
import { useLanguage } from '../../context/LanguageContext';

export function NewsPreview() {
  const previewArticles = newsArticles.slice(0, 3);
  const { language, t } = useLanguage();

  return (
    <section className="relative z-10 py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-[#004fb0] font-bold tracking-wider uppercase text-sm mb-4 block">
              {language === 'fr' ? 'Mises à jour & Annonces' : 'Updates & Announcements'}
            </span>
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-4">{t('nav.latestNews')}</h2>
            <p className="text-slate-600 text-lg">
              {language === 'fr' 
                ? 'Restez informé de nos dernières initiatives, des développements mondiaux des droits humains et de l\'impact communautaire.'
                : 'Stay informed about our latest initiatives, global human rights developments, and community impact.'}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              to="/news"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors border border-slate-200"
            >
              {language === 'fr' ? 'Voir Toutes les Actualités' : 'View All News'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {previewArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col group hover:shadow-md transition-shadow"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#004fb0] shadow-sm">
                    {language === 'fr' && article.categoryFr ? article.categoryFr : article.category}
                  </span>
                </div>
                <img 
                  src={article.image} 
                  alt={language === 'fr' && article.titleFr ? article.titleFr : article.title}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${(article.image.includes('USDIRMeeting') || article.image.includes('drwithabdur')) ? 'object-top' : ''}`}
                />
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{article.date}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-snug">
                  {language === 'fr' && article.titleFr ? article.titleFr : article.title}
                </h3>
                
                <p className="text-slate-600 mb-6 line-clamp-3 flex-1 text-sm leading-relaxed">
                  {language === 'fr' && article.contentFr ? article.contentFr : article.content}
                </p>
                
                <Link 
                  to={`/news/${article.id}`}
                  className="inline-flex items-center gap-2 text-[#004fb0] font-bold hover:text-[#003b86] transition-colors group/link mt-auto w-fit"
                >
                  {language === 'fr' ? 'Lire l\'Article' : 'Read Article'}
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
