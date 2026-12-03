import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Globe, ArrowRight, Clock, Star, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Events() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-[#004fb0] py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('/drwithabdur.jpg')] bg-cover bg-top"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#004fb0] via-[#004fb0]/90 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl text-white"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-400/20 text-blue-100 backdrop-blur-sm border border-blue-300/30 font-mono text-xs uppercase tracking-widest mb-6">
              {language === 'fr' ? 'Événement Mondial Passé' : 'Past Global Event'}
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
              {language === 'fr' ? 'Sommet International des Droits de l\'Homme' : 'International Human Rights Summit'}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl font-light leading-relaxed">
              {language === 'fr' 
                ? 'Rejoignez les dirigeants mondiaux, les défenseurs et les jeunes délégués pour défendre les droits humains universels et bâtir un avenir de paix et d\'égalité.' 
                : 'Join global leaders, advocates, and youth delegates in advocating for universal human rights and building a future of peace and equality.'}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mb-10 text-blue-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="font-semibold">{language === 'fr' ? '24 - 26 Septembre' : 'September 24 - 26'}</p>
                  <p className="text-sm text-blue-200">{language === 'fr' ? 'Trois Jours d\'Impact' : 'Three Days of Impact'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold">{language === 'fr' ? 'Siège Mondial' : 'Global Headquarters'}</p>
                  <p className="text-sm text-blue-200">{language === 'fr' ? 'New York & Virtuel' : 'New York City & Virtual'}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#register"
                className="bg-white text-[#004fb0] px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-colors flex items-center gap-2 group"
              >
                {language === 'fr' ? 'S\'inscrire Maintenant' : 'Register Now'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#agenda"
                className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
              >
                {language === 'fr' ? 'Voir l\'Agenda' : 'View Agenda'}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-8 h-8 text-[#004fb0]" />
                <h2 className="font-display text-3xl font-bold text-slate-900">{language === 'fr' ? 'À Propos du Sommet' : 'About the Summit'}</h2>
              </div>
              <div className="prose prose-lg text-slate-600">
                <p>
                  {language === 'fr' 
                    ? 'Le Sommet International des Droits de l\'Homme est notre événement annuel phare qui rassemble des jeunes exceptionnels, des sommités des droits de l\'homme, des dirigeants communautaires et des responsables du monde entier. Le sommet vise à donner aux délégués les moyens de devenir des défenseurs de la tolérance et de la paix par le biais de l\'éducation sur la Déclaration Universelle des Droits de l\'Homme des Nations Unies.' 
                    : 'The International Human Rights Summit is our flagship annual event that brings together exceptional youth, human rights luminaries, community leaders, and officials from around the world. The summit aims to empower delegates to become advocates for tolerance and peace through education on the United Nations Universal Declaration of Human Rights.'}
                </p>
                <p>
                  {language === 'fr' 
                    ? 'Le sommet de cette année se concentre sur la réduction de l\'écart entre les politiques et l\'action sur le terrain. Les participants prendront part à des tables rondes de haut niveau, des ateliers interactifs et des sessions de réseautage conçues pour favoriser la collaboration internationale.' 
                    : 'This year\'s summit focuses on bridging the gap between policy and grassroots action. Participants will engage in high-level panel discussions, interactive workshops, and networking sessions designed to foster international collaboration.'}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 list-none pl-0">
                  <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <Users className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{language === 'fr' ? 'Réseautage avec des ONG mondiales' : 'Networking with global NGOs'}</span>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{language === 'fr' ? 'Éducation aux Droits Humains' : 'Human Rights Education'}</span>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <Star className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{language === 'fr' ? 'Ambassadeur Jeunesse' : 'Youth Ambassadorship'}</span>
                  </li>
                  <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <Globe className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{language === 'fr' ? 'Discussions Politiques Mondiales' : 'Global Policy Discussions'}</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Video Section */}
            <section className="mt-12">
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">{language === 'fr' ? 'Vidéo de Présentation du Sommet' : 'Summit Overview Video'}</h2>
              <div className="relative w-full overflow-hidden rounded-2xl shadow-lg aspect-video bg-slate-200">
                <iframe 
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/05J91BnSSC8?si=zpdybO_ldT2Q5pbv" 
                  title="YouTube video player"
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </div>
            </section>

            <section id="agenda">
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-8 mt-12">{language === 'fr' ? 'Agenda du Sommet' : 'Summit Agenda'}</h2>
              
              <div className="space-y-6">
                {/* Day 1 */}
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900">{language === 'fr' ? 'Jour 1 : Cérémonie d\'Ouverture' : 'Day 1: Opening Ceremony'}</h3>
                    <span className="text-sm font-medium text-[#004fb0]">Sept 24</span>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="flex gap-4">
                      <div className="w-20 shrink-0 font-mono text-sm text-slate-500 font-medium">09:00 AM</div>
                      <div>
                        <h4 className="font-bold text-slate-900">{language === 'fr' ? 'Inscription & Petit-déjeuner de Bienvenue' : 'Registration & Welcome Breakfast'}</h4>
                        <p className="text-slate-600 text-sm mt-1">{language === 'fr' ? 'Réseautage et retrait des badges.' : 'Networking and credential pickup.'}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-20 shrink-0 font-mono text-sm text-slate-500 font-medium">10:30 AM</div>
                      <div>
                        <h4 className="font-bold text-slate-900">{language === 'fr' ? 'Discours : L\'État des Droits Humains Aujourd\'hui' : 'Keynote: The State of Human Rights Today'}</h4>
                        <p className="text-slate-600 text-sm mt-1">{language === 'fr' ? 'Discours d\'ouverture par des dignitaires internationaux.' : 'Opening address by international dignitaries.'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day 2 */}
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900">{language === 'fr' ? 'Jour 2 : Ateliers & Panels' : 'Day 2: Workshops & Panels'}</h3>
                    <span className="text-sm font-medium text-[#004fb0]">Sept 25</span>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="flex gap-4">
                      <div className="w-20 shrink-0 font-mono text-sm text-slate-500 font-medium">10:00 AM</div>
                      <div>
                        <h4 className="font-bold text-slate-900">{language === 'fr' ? 'Panel du Leadership des Jeunes' : 'Youth Leadership Panel'}</h4>
                        <p className="text-slate-600 text-sm mt-1">{language === 'fr' ? 'Histoires inspirantes de jeunes défenseurs créant un changement local.' : 'Inspiring stories from young advocates creating local change.'}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-20 shrink-0 font-mono text-sm text-slate-500 font-medium">02:00 PM</div>
                      <div>
                        <h4 className="font-bold text-slate-900">{language === 'fr' ? 'Ateliers de Politiques Interactifs' : 'Interactive Policy Workshops'}</h4>
                        <p className="text-slate-600 text-sm mt-1">{language === 'fr' ? 'Sessions en petits groupes axées sur des articles spécifiques de la DUDH.' : 'Breakout sessions focusing on specific UDHR articles.'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200" id="register">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">{language === 'fr' ? 'Réservez Votre Place' : 'Reserve Your Spot'}</h3>
              <p className="text-slate-600 mb-6 text-sm">{language === 'fr' ? 'Rejoignez des délégués de plus de 50 nations. L\'espace est limité.' : 'Join delegates from over 50 nations. Space is limited.'}</p>
              
              <form className="space-y-4" action="https://formspree.io/f/xaqgwyra" method="POST">
                <input type="hidden" name="form_type" value="Event Registration" />
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{language === 'fr' ? 'Nom Complet' : 'Full Name'}</label>
                  <input type="text" name="name" required className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#004fb0] focus:border-transparent outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{language === 'fr' ? 'Adresse Email' : 'Email Address'}</label>
                  <input type="email" name="email" required className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#004fb0] focus:border-transparent outline-none" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{language === 'fr' ? 'Organisation / Type de Présence' : 'Organization / Attendance Type'}</label>
                  <select name="type" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#004fb0] focus:border-transparent outline-none bg-white">
                    <option>{language === 'fr' ? 'Délégué Jeunesse' : 'Youth Delegate'}</option>
                    <option>{language === 'fr' ? 'Représentant d\'ONG' : 'NGO Representative'}</option>
                    <option>{language === 'fr' ? 'Représentant du Gouvernement' : 'Government Official'}</option>
                    <option>{language === 'fr' ? 'Admission Générale' : 'General Admission'}</option>
                  </select>
                </div>
                
                <button type="submit" className="w-full bg-[#004fb0] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#003b86] transition-colors mt-6">
                  {language === 'fr' ? 'Soumettre l\'Inscription' : 'Submit Registration'}
                </button>
              </form>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Globe size={100} />
              </div>
              <h3 className="font-display text-xl font-bold mb-4 relative z-10">{language === 'fr' ? 'Pourquoi Participer ?' : 'Why Attend?'}</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 bg-accent rounded-full shrink-0"></div>
                  {language === 'fr' ? 'Connectez-vous avec des défenseurs internationaux des droits de l\'homme.' : 'Connect with international human rights defenders.'}
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 bg-accent rounded-full shrink-0"></div>
                  {language === 'fr' ? 'Acquérez des outils pratiques pour le plaidoyer dans votre communauté.' : 'Gain practical tools for advocacy in your local community.'}
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <div className="mt-1 w-1.5 h-1.5 bg-accent rounded-full shrink-0"></div>
                  {language === 'fr' ? 'Recevez un certificat officiel de participation.' : 'Receive an official certificate of participation.'}
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
