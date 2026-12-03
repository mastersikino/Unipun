import React from 'react';
import { motion } from 'framer-motion';
import { Building2, FileText, CheckCircle2, ShieldCheck, MapPin, CalendarClock, Hash } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Corporate() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-secondary/20 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
            <Building2 className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            {language === 'fr' ? 'Informations de l\'Entreprise' : 'Corporate Info'}
          </h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Enregistrement officiel et détails de la société de United Nature International Peace UNIPUN (Canada).'
              : 'Official registration and corporate details of United Nature International Peace UNIPUN (Canada).'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Federal Registration */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
              <ShieldCheck className="w-6 h-6 text-secondary" />
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {language === 'fr' ? 'Enregistrement Fédéral' : 'Federal Registration'}
              </h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> {language === 'fr' ? 'Nom Légal' : 'Legal Name'}
                </p>
                <p className="text-lg text-slate-900 font-medium">United Nature International Peace UNIPUN (Canada)</p>
              </div>
              
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> {language === 'fr' ? 'Type d\'Organisation' : 'Organization Type'}
                </p>
                <p className="text-lg text-slate-900 font-medium">
                  {language === 'fr' ? 'Société Fédérale à But Non Lucratif' : 'Federal Not-for-Profit Corporation'}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <Hash className="w-4 h-4" /> {language === 'fr' ? 'Numéro de Société Fédérale' : 'Federal Corporation Number'}
                </p>
                <p className="text-lg text-slate-900 font-medium">1788073-1</p>
              </div>
              
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <CalendarClock className="w-4 h-4" /> {language === 'fr' ? 'Date de Constitution' : 'Incorporation Date'}
                </p>
                <p className="text-lg text-slate-900 font-medium">
                  {language === 'fr' ? 'Fédéral : 3 Juin 2026' : 'Federal: June 3, 2026'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quebec Registration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
              <CheckCircle2 className="w-6 h-6 text-secondary" />
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {language === 'fr' ? 'Enregistrement au Québec' : 'Quebec Registration'}
              </h2>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> {language === 'fr' ? 'Nom Légal' : 'Legal Name'}
                </p>
                <p className="text-lg text-slate-900 font-medium">UNITED NATURE INTERNATIONAL PEACE UNIPUN (CANADA)</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {language === 'fr' ? 'Adresse Enregistrée' : 'Registered Address'}
                </p>
                <p className="text-lg text-slate-900 font-medium leading-relaxed">
                  1-752 rue Jean-Talon O<br />
                  Montréal (Québec) H3N1S2<br />
                  Canada
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                    <Hash className="w-4 h-4" /> NEQ
                  </p>
                  <p className="text-lg text-slate-900 font-medium">1182228529</p>
                </div>
                <div>
                   <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                    <CalendarClock className="w-4 h-4" /> {language === 'fr' ? 'Date de Constitution' : 'Incorporation Date'}
                  </p>
                  <p className="text-lg text-slate-900 font-medium">
                    {language === 'fr' ? '12 Juin 2026' : 'June 12, 2026'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      {language === 'fr' ? 'Statut' : 'Status'}
                    </p>
                    <p className="text-lg text-slate-900 font-medium">Immatriculée</p>
                 </div>
                 <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      {language === 'fr' ? 'Statut du Nom' : 'Name Status'}
                    </p>
                    <p className="text-lg text-slate-900 font-medium">En vigueur</p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
