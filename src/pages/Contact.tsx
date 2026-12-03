import React from 'react';
import { motion } from 'motion/react';
import { Mail, Scale } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Contact() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
        >
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-secondary/20 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
            <Scale className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            {language === 'fr' ? 'Nous Contacter' : 'Contact Us'}
          </h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Contactez-nous et nous vous répondrons dans les plus brefs délais.'
              : 'Get in touch and we will get back to you as soon as possible.'}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 p-8 md:p-12 rounded-3xl shadow-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <Mail className="w-8 h-8 text-accent" />
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {language === 'fr' ? 'Entrer en Contact' : 'Get in Touch'}
              </h3>
            </div>
            
            <form className="space-y-6" action="https://formspree.io/f/xaqgwyra" method="POST">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {language === 'fr' ? 'Prénom' : 'First Name'}
                  </label>
                  <input 
                    name="first_name"
                    type="text" 
                    placeholder={language === 'fr' ? 'Jean' : 'John'}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {language === 'fr' ? 'Nom de famille' : 'Last Name'}
                  </label>
                  <input 
                    name="last_name"
                    type="text" 
                    placeholder={language === 'fr' ? 'Dupont' : 'Doe'}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Adresse E-mail' : 'Email Address'}
                </label>
                <input 
                  name="email"
                  type="email" 
                  placeholder={language === 'fr' ? 'jean@exemple.com' : 'john@example.com'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Sujet' : 'Subject'}
                </label>
                <input 
                  name="subject"
                  type="text" 
                  placeholder={language === 'fr' ? 'Comment pouvons-nous vous aider ?' : 'How can we help you?'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {language === 'fr' ? 'Message' : 'Message'}
                </label>
                <textarea 
                  name="message"
                  rows={4}
                  placeholder={language === 'fr' ? 'Votre message ici...' : 'Your message here...'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(0,0,0,0.05)] hover:shadow-md mt-4 tracking-wide uppercase text-sm"
              >
                {language === 'fr' ? 'Envoyer le Message' : 'Send Message'}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
