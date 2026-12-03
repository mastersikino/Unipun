import React from 'react';
import { motion } from 'motion/react';
import { Award, Star, Globe2, ShieldCheck, Scale, Users, Target } from 'lucide-react';
import { CouncilBanner } from '../components/ui/CouncilBanner';
import { useLanguage } from '../context/LanguageContext';

export function Leadership() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            {language === 'fr' ? 'Notre Direction' : 'Our Leadership'}
          </h1>
          <p className="text-slate-600 text-lg mb-4">
            {language === 'fr' 
              ? 'Des défenseurs dévoués des droits de l\'homme qui prônent une "Justice égale pour tous" et font progresser les Objectifs de Développement Durable.'
              : 'Dedicated human rights defenders advocating for "Equal Justice for Everyone" and advancing the Sustainable Development Goals.'}
          </p>
        </motion.div>


        {/* Team Section */}
        <div className="max-w-7xl mx-auto mb-24">
          <div className="text-center mb-12">
            <span className="text-[#004fb0] font-mono tracking-widest uppercase text-sm mb-4 block">
              {language === 'fr' ? 'Comité National' : 'National Committee'}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              {language === 'fr' ? 'Nos Directeurs' : 'Our Directors'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-sm mx-auto md:max-w-none justify-center">
            {[
              { name: "Kamal Ammar Khodja", img: "/team8.jpg", role: language === 'fr' ? "Vice-Président National" : "National Vice President" },
              { 
                name: "Oumar Bamba", 
                img: "/omarbamba.jpg", 
                role: language === 'fr' ? "Coordinateur National" : "National Coordinator",
                membershipId: "INT2614/UNIP 14021117ca",
                showText: true
              },
              { 
                name: "Mehmood Yaser", 
                img: "/yasermahmood.png", 
                role: language === 'fr' ? "Directeur" : "Director",
                showText: true
              },
              { name: "Abdur Rashid Khan", img: "/team7.jpg", role: language === 'fr' ? "Coordinateur National Adjoint" : "Deputy National Coordinator" },
              { name: "MD Morsaleen", img: "/team6.jpg", role: language === 'fr' ? "Coordinateur National de l'Organisation" : "National Organizing Coordinator" },
              { name: "Madina Kamil", img: "/madina.jpg", role: language === 'fr' ? "Leader Nat. des Femmes" : "Nat. Women's Leader" },
              { name: "Jiang Hai Yan", img: "/team1.jpg", role: language === 'fr' ? "Coordinatrice Nat. des Femmes" : "Nat. Women's Coordinator" },
              { name: "Shikdar Shubroto", img: "/team5.jpg", role: language === 'fr' ? "Coordinateur National de la Protection de l'Enfance" : "National Child Protection Coordinator" },
              { name: "Mahmudur Rahman", img: "/team4.jpg", role: language === 'fr' ? "Secrétaire National à la Presse et aux Publications" : "National Press & Publication Secretary" }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <CouncilBanner 
                  name={member.name}
                  role={member.role} 
                  imageSrc={member.img}
                  membershipId={member.membershipId}
                  showText={member.showText}
                  email="unipcanada@gmail.com"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Strategic Directives */}
        <div className="pt-20 border-t border-slate-800 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent font-mono tracking-widest uppercase text-sm mb-4 block">
              {language === 'fr' ? 'Notre Mandat' : 'Our Mandate'}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              {language === 'fr' ? 'Objectifs Stratégiques' : 'Strategic Objectives'}
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              {language === 'fr'
                ? 'Le Comité Canada de l\'UNIPHQ s\'est engagé à mettre en œuvre la Déclaration Universelle des Droits de l\'Homme par le biais d\'initiatives concrètes et communautaires.'
                : 'The UNIPHQ Canada Committee is dedicated to implementing the Universal Declaration of Human Rights through actionable, community-driven initiatives.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-secondary/30 transition-colors"
            >
              <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6 border border-secondary/20 shadow-lg">
                <Scale size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{language === 'fr' ? 'Justice Égale' : 'Equal Justice'}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {language === 'fr'
                  ? 'Garantir aux communautés marginalisées l\'accès à une représentation et à une défense juridiques équitables, en défendant fermement le principe fondamental d\'une justice égale pour tous.'
                  : 'Ensuring marginalized communities have access to fair legal representation and advocacy, firmly upholding the core tenet of equal justice for everyone.'}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-accent/30 transition-colors"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6 border border-accent/20 shadow-lg">
                <Globe2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{language === 'fr' ? 'Portée Mondiale' : 'Global Reach'}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {language === 'fr'
                  ? 'Collaborer étroitement avec le Pacte Mondial des Nations Unies pour garantir que les efforts locaux contribuent efficacement aux objectifs internationaux de développement durable.'
                  : 'Collaborating closely with the UN Global Compact to ensure localized efforts contribute effectively to international sustainable development goals.'}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-green-500/30 transition-colors"
            >
              <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 mb-6 border border-green-500/20 shadow-lg">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{language === 'fr' ? 'Assistance aux Réfugiés' : 'Refugee Assistance'}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {language === 'fr'
                  ? 'Partenariats directs avec des organismes locaux et internationaux, dont le HCR, pour fournir une aide proactive et un soutien opérationnel aux personnes déplacées.'
                  : 'Partnering directly with local and international bodies including UNHCR to deliver proactive aid and operational support to displaced individuals.'}
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}
