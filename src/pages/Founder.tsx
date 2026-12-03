import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Founder() {
  const [isExpanded, setIsExpanded] = useState(false);
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#004fb0] font-mono tracking-widest uppercase text-sm mb-4 block">
            {language === 'fr' ? 'Notre Visionnaire' : 'Our Visionary'}
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            {language === 'fr' ? 'Notre Président' : 'Our President'}
          </h1>
          <div className="w-24 h-1 bg-[#004fb0] rounded-full mx-auto mb-12"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto mb-24">
          {/* Founder Image */}
          <div className="mb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block relative rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 bg-white p-4"
            >
              <img 
                src="/founder-pic-professional.jpg" 
                alt="Dr. Rashid Abdur, Professional Portrait"
                className="w-full max-w-xs md:max-w-sm h-auto object-contain rounded-2xl mx-auto"
              />
            </motion.div>
          </div>

          {/* Founder Biography */}
          <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-lg">
            <div className="flex flex-col items-center text-center gap-4 mb-10">
              <div className="w-16 h-16 bg-[#004fb0]/10 rounded-full flex items-center justify-center text-[#004fb0]">
                <Award size={32} />
              </div>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900">Dr. Abdur Rashid</h2>
                <p className="text-[#004fb0] font-mono tracking-widest uppercase text-sm mt-3 font-semibold">
                  {language === 'fr' ? 'Fondateur, Directeur & Président' : 'Founder, Director & President'}
                </p>
              </div>
            </div>
            
            <div className="space-y-6 text-slate-600 leading-relaxed text-base md:text-lg">
              <p>
                {language === 'fr' 
                  ? "Dr Abdur Rashid, né en 1965, est un comptable professionnel et entrepreneur doté d'une vaste expertise en finance et en gestion des affaires. Actuellement chef de la direction (PDG) et fondateur de Far West Accounting Inc., le Dr Rashid s'est bâti une solide réputation en fournissant des services comptables et financiers complets. En plus de ce rôle, il est le fondateur et président de 786 Holding Inc."
                  : "Dr. Abdur Rashid, born in 1965, is a Professional Accountant and entrepreneur with extensive expertise in finance and business management. Currently serving as the Chief Executive Officer (CEO) and Founder of Far West Accounting Inc., Dr. Rashid has established a strong reputation for providing comprehensive accounting and financial services. In addition to this role, he is the Founder and President of 786 Holding Inc."}
              </p>
              
              <p>
                {language === 'fr'
                  ? "Le Dr Rashid possède une formation diversifiée, comprenant un récent doctorat en études sociales et humaines avec spécialisation en droits de l'homme de l'Atlantic International University, une maîtrise en administration des affaires avec spécialisation en comptabilité de l'Atlantic International University, des certificats en comptabilité professionnelle et gestion d'entreprise de la London School of Business Administration, et un diplôme d'études collégiales en gestion des technologies de l'information du Collège CDI au Québec. Il a approfondi son développement professionnel avec un mini MBA de l'International Business Management Institute (IBMI) et une licence de gestionnaire professionnel agréé avec l'Ordre des administrateurs agréés du Québec (OAAQ). Avec une expertise supplémentaire et un engagement continu, il est Comptable en Management Accrédité (CMA) de la GAFM, membre associé de l'AICPA (Association of International Certified Professional Accountants) et membre de l'Association des MBA du Québec."
                  : "Dr. Rashid holds a diverse educational background, including a recently pursued his Doctorate in Social and Human studies, Major in Human Rights from Atlantic International University, an Masters of Business Administration, Major in Accountancy from Atlantic International University, certificate studies in Professional Accounting and Business Management from the London School of Business Administration, information technology Management College Degree from CDI College in Quebec, He has furthered his professional development with a Mini MBA from the International Business Management Institute (IBMI) and Licence Professional Chartered Manager with the Ordre des administrateurs agréés du Québec (OAAQ) With additional expertise and an ongoing commitment, he is an Accredited Management Accountant (AMA) of the GAFM, an Associate Member of the AICPA, the Association of International Certified Professional Accountants, and a member of the Association des MBA du Québec."}
              </p>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden space-y-6 pt-2"
                  >
                    <p>
                      {language === 'fr'
                        ? "Le Dr Rashid détient diverses certifications du US Institute of Diplomacy and Human Rights, démontrant sa vaste expertise. Il a maîtrisé le cours et est devenu Consultant Certifié en Affaires Internationales et Protocole en 2025. Il est également certifié en tant que Défenseur des droits des personnes handicapées, Consultant Certifié en Protocole Diplomatique, Consultant Certifié en Droits de l'Homme et Consultant Certifié en Affaires. En 2024, le Dr Rashid a remporté le prix du « Meilleur consultant en droits de l'homme » décerné par l'US Institute of Diplomacy and Human Rights."
                        : "Dr. Rashid holds diverse certifications from the US Institute of Diplomacy and Human Rights, demonstrating their broad expertise. He has mastered the course and is a Certified International Business and Protocol Consultant in 2025. He is also certified as a Disability Rights Advocate, a Certified Diplomatic Protocol Consultant, a Certified Human Rights Consultant, and a Certified Business Consultant. In 2024, Dr. Rashid was the award-winning winner of the “Best Human Rights Consultant” award by the US Institute of Diplomacy and Human Rights."}
                    </p>
                    <p>
                      {language === 'fr'
                        ? "Le Dr Rashid s'est activement engagé dans le plaidoyer international, participant au Sommet international sur les droits des personnes handicapées 2022 à Istanbul et au Forum sur la reconstruction de l'Ukraine à Bucarest, en Roumanie, en 2023. Il a également participé au 18e Sommet international des droits de l'homme en 2024 et au 19e Sommet international des droits de l'homme en 2025, tous deux tenus au siège des Nations Unies à New York, soulignant son engagement à faire progresser les droits des personnes handicapées dans le monde et la défense des droits de l'homme."
                        : "Dr. Rashid has actively engaged in international advocacy, attending the International Summit on Disability Rights 2022 in Istanbul, the Rebuilding Ukraine Forum in Bucharest, Romania, in 2023. He also attended the 18th International Human Rights Summit in 2024 and the 19th International Human Rights Summit in 2025, both held at the United Nations Headquarters in New York, underscoring his commitment to advancing global disability rights and Human Rights Advocacy."}
                    </p>
                    <p>
                      {language === 'fr'
                        ? "Le dévouement du Dr Rashid envers sa profession et son travail de plaidoyer continue de générer un impact positif dans les domaines de la finance, des droits de l'homme et du développement communautaire à travers le monde."
                        : "Dr. Rashid's dedication to both his profession and his advocacy work continues to drive a positive impact in the fields of finance, human rights, and community development worldwide."}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-center mt-10">
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white rounded-full font-medium hover:bg-[#004fb0] transition-colors shadow-md hover:shadow-lg group"
                >
                  {isExpanded 
                    ? (language === 'fr' ? 'Lire Moins' : 'Read Less') 
                    : (language === 'fr' ? 'Lire Plus de Biographie' : 'Read More Biography')}
                  {isExpanded ? (
                    <ChevronUp size={20} className="group-hover:-translate-y-0.5 transition-transform" />
                  ) : (
                    <ChevronDown size={20} className="group-hover:translate-y-0.5 transition-transform" />
                  )}
                </button>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
              <div className="text-slate-500 font-medium w-full flex flex-col sm:flex-row justify-center sm:justify-between items-center px-4">
                <span className="block text-slate-800 font-semibold mb-2 sm:mb-0">
                  {language === 'fr' ? 'Détails de contact:' : 'Contact details:'}
                </span>
                <div>
                  <a href="mailto:unipcanada@gmail.com" className="hover:text-[#004fb0] transition-colors inline-block mr-6">unipcanada@gmail.com</a>
                  <a href="tel:514-794-0584" className="hover:text-[#004fb0] transition-colors inline-block">514-794-0584</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
