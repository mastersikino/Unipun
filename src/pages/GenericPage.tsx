import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export function GenericPage({ title }: { title: string }) {
  const { language } = useLanguage();
  return (
    <div className="pt-48 pb-24 min-h-[70vh] bg-slate-50 flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">{title}</h1>
        <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
          {language === 'fr' 
            ? `Nous mettons actuellement à jour cette section. Veuillez revenir bientôt pour des informations détaillées.` 
            : `We are currently updating this section. Please check back soon for detailed information.`}
        </p>
      </div>
    </div>
  );
}
