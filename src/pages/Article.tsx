import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, ArrowLeft } from 'lucide-react';
import { newsArticles } from '../data/newsData';
import { useLanguage } from '../context/LanguageContext';

export function Article() {
  const { id } = useParams();
  const article = newsArticles.find(a => a.id === Number(id));
  const { language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="pt-48 pb-24 bg-slate-50 min-h-[70vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">{language === 'fr' ? 'Article non trouvé' : 'Article Not Found'}</h1>
        <Link to="/news" className="text-[#004fb0] hover:underline font-medium">
          {language === 'fr' ? 'Retour aux actualités' : 'Return to News'}
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-8"
        >
          <Link to="/news" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 font-medium">
            <ArrowLeft className="w-4 h-4" />
            {language === 'fr' ? 'Retour aux actualités' : 'Back to News'}
          </Link>
          <span className="bg-[#004fb0]/10 text-[#004fb0] px-3 py-1 rounded-full text-xs font-bold mb-6 inline-block">
            {language === 'fr' && article.categoryFr ? article.categoryFr : article.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
            {language === 'fr' && article.titleFr ? article.titleFr : article.title}
          </h1>
          <div className="flex items-center gap-2 text-slate-500 mb-8 font-medium">
            <Calendar className="w-5 h-5" />
            <span>{article.date}</span>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 mb-12 bg-white"
        >
          <img 
            src={article.image} 
            alt={language === 'fr' && article.titleFr ? article.titleFr : article.title}
            className={`w-full aspect-[21/9] object-cover ${(article.image.includes('USDIRMeeting') || article.image.includes('drwithabdur')) ? 'object-top' : ''}`}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg prose-slate max-w-none prose-p:leading-relaxed prose-p:mb-6"
        >
          <p className="text-xl font-medium text-slate-800 leading-relaxed mb-8">
            {language === 'fr' && article.contentFr ? article.contentFr : article.content}
          </p>
          <p className="text-slate-600 whitespace-pre-wrap">
            {language === 'fr' && article.fullContentFr ? article.fullContentFr : article.fullContent}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
