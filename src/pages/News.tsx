import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import { newsArticles } from '../data/newsData';
import { useLanguage } from '../context/LanguageContext';

export function News() {
  const { language, t } = useLanguage();
  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[#004fb0] font-bold tracking-wider uppercase text-sm mb-4 block">
              {language === 'fr' ? 'Mises à jour & Annonces' : 'Updates & Announcements'}
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">{t('nav.latestNews')}</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {language === 'fr' 
                ? 'Restez informé de nos dernières initiatives, des développements mondiaux des droits humains et de l\'impact communautaire.'
                : 'Stay informed about our latest initiatives, global human rights developments, and community impact.'}
            </p>
          </motion.div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col group hover:shadow-md transition-shadow"
            >
              <div className="relative h-60 overflow-hidden">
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
                  {language === 'fr' ? 'Lire l\'Article Complet' : 'Read Full Article'}
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
