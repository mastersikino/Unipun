import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Membership() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-secondary/20 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
            <ShieldCheck className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            {language === 'fr' ? 'Demande d\'Adhésion' : 'Membership Application'}
          </h1>
          <p className="text-slate-600 text-lg md:text-xl">
            {language === 'fr' 
              ? 'Enregistrez votre adhésion et devenez membre du comité de UNIPHQ Canada. Associez-vous à nous pour défendre une justice équitable pour tous.' 
              : 'Save your Membership and become a part of the UNIPHQ Canada Committee. Partner with us to advocate for equal justice for everyone.'}
          </p>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 p-8 md:p-12 rounded-3xl shadow-xl"
        >
            <form className="space-y-6" action="https://formspree.io/f/xaqgwyra" method="POST">
              <input type="hidden" name="form_type" value="Membership Application" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {language === 'fr' ? 'Prénom' : 'First Name'}
                  </label>
                  <input 
                    name="first_name"
                    type="text" 
                    placeholder="John"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {language === 'fr' ? 'Nom de Famille' : 'Last Name'}
                  </label>
                  <input 
                    name="last_name"
                    type="text" 
                    placeholder="Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Adresse Email' : 'Email Address'}
                </label>
                <input 
                  name="email"
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Parcours Professionnel / Organisation' : 'Professional Background / Organization'}
                </label>
                <input 
                  name="background"
                  type="text" 
                  placeholder={language === 'fr' ? 'Votre organisation ou rôle...' : 'Your organization or role...'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Message ou Demande' : 'Message or Inquiry'}
                </label>
                <textarea 
                  name="message"
                  rows={4}
                  placeholder={language === 'fr' ? 'Comment aimeriez-vous contribuer à la mission?' : 'How would you like to contribute to the mission?'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(0,0,0,0.05)] hover:shadow-md mt-4 tracking-wide uppercase text-sm"
              >
                {language === 'fr' ? 'Soumettre la Demande' : 'Submit Application'}
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
