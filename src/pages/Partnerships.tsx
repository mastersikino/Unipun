import React from 'react';
import { motion } from 'motion/react';
import { Users, Shield, Network, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const chairPersons = [
  {
    name: "H.E.AMB.DR.Y.DALIYAN NAWENTHIRAH",
    roles: {
      en: ["GENERAL PRESIDENT"],
      fr: ["PRÉSIDENT GÉNÉRAL"]
    },
    image: "/chair-president.png"
  },
  {
    name: "H.E.AMB.DR. D. N. JERINA",
    roles: {
      en: ["GENERAL SECRETARY"],
      fr: ["SECRÉTAIRE GÉNÉRALE"]
    },
    image: "/chair-secretary.png"
  },
  {
    name: "H.E.AMB.DR.RAJU SAHA",
    roles: {
      en: [
        "INTERNATIONAL COORDINATOR (WORLD WIDE)",
        "INTERNATIONAL DIRECTOR (ASIA)",
        "NATIONAL PRESIDENT BANGLADESH"
      ],
      fr: [
        "COORDINATEUR INTERNATIONAL (MONDE ENTIER)",
        "DIRECTEUR INTERNATIONAL (ASIE)",
        "PRÉSIDENT NATIONAL BANGLADESH"
      ]
    },
    image: "/chair-coordinator.png"
  }
];

export function Partnerships() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
        
        {/* Collaborations, Affiliations and Strategic Partnerships */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="pt-8"
        >
           <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 flex flex-wrap items-center justify-center gap-4 text-center">
             <Network className="text-accent w-8 h-8 md:w-10 md:h-10 shrink-0" /> 
             <span className="break-words">
               {language === 'fr' ? 'Partenariats Stratégiques' : 'Strategic Partnerships'}
             </span>
           </h2>
           <div className="max-w-4xl mx-auto">
             <p className="text-slate-600 text-lg leading-relaxed mb-6">
               {language === 'fr'
                 ? 'United Nature International Peace UNIPUN Canada reconnaît qu\'un progrès significatif et durable est atteint grâce à la coopération, au partenariat et à un engagement partagé envers l\'humanité, la paix, les droits de l\'homme et le développement durable.'
                 : 'United Nature International Peace UNIPUN Canada recognizes that meaningful and lasting progress is achieved through cooperation, partnership, and shared commitment to humanity, peace, human rights, and sustainable development.'}
             </p>
             <p className="text-slate-600 text-lg leading-relaxed mb-8">
               {language === 'fr'
                 ? 'Pour renforcer son impact et étendre ses opportunités de collaboration, UNIPUN Canada maintient des affiliations, des relations de coopération et des partenariats stratégiques avec des organisations qui partagent sa vision et ses valeurs, notamment :'
                 : 'To strengthen its impact and expand opportunities for collaboration, UNIPUN Canada maintains affiliations, cooperative relationships, and strategic partnerships with organizations that share its vision and values, including:'}
             </p>

             <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
               <li className="bg-white rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 overflow-hidden">
                 <div className="flex flex-col items-center text-center gap-4 p-6 w-full h-full">
                   <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-100 shrink-0 p-2">
                     <img src="/united-nature-peace-logo.png" alt="UNIP UN Sri Lanka" className="w-full h-full object-contain" />
                   </div>
                   <span className="font-medium text-slate-800 hover:text-[#004fb0] transition-colors">United Nature International Peace (UNIP UN), Sri Lanka</span>
                 </div>
               </li>
               <li className="bg-white rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 overflow-hidden">
                 <div className="flex flex-col items-center text-center gap-4 p-6 w-full h-full">
                   <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-100 shrink-0 p-2">
                     <img src="/ihrc-logo.jpg" alt="IHRC USA" className="w-full h-full object-contain" />
                   </div>
                   <span className="font-medium text-slate-800 hover:text-[#004fb0] transition-colors">International Human Rights Council (IHRC), United States of America</span>
                 </div>
               </li>
               <li className="bg-white rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 overflow-hidden">
                 <div className="flex flex-col items-center text-center gap-4 p-6 w-full h-full">
                   <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-100 shrink-0 p-2">
                     <img src="/lifeProtectionLogo.png" alt="Life Protection-Vie Canada" className="w-full h-full object-contain" />
                   </div>
                   <span className="font-medium text-slate-800 hover:text-[#004fb0] transition-colors">Life Protection-Vie of Canada</span>
                 </div>
               </li>
               <li className="bg-white rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 overflow-hidden">
                 <div className="flex flex-col items-center text-center gap-4 p-6 w-full h-full">
                   <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-100 shrink-0 p-2">
                     <img src="/usidhr-logo.webp" alt="USIDHR" className="w-full h-full object-contain" />
                   </div>
                   <span className="font-medium text-slate-800 hover:text-[#004fb0] transition-colors">US Institute of Diplomacy and Human Rights</span>
                 </div>
               </li>
             </ul>

             <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
               {language === 'fr' 
                 ? 'À travers ces relations de collaboration, UNIPUN Canada cherche à :'
                 : 'Through these collaborative relationships, UNIPUN Canada seeks to:'}
             </h3>
             <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
               {(language === 'fr' ? [
                 "Promouvoir la coopération internationale et la compréhension interculturelle.",
                 "Soutenir les initiatives de consolidation de la paix, humanitaires et de développement communautaire.",
                 "Faire progresser l'éducation et la défense des droits de l'homme.",
                 "Encourager la responsabilité environnementale et le développement durable.",
                 "Renforcer la capacité de leadership et l'engagement civique.",
                 "Favoriser l'échange de connaissances et l'action collaborative au-delà des frontières."
               ] : [
                 "Promote international cooperation and intercultural understanding.",
                 "Support peacebuilding, humanitarian, and community development initiatives.",
                 "Advance human rights education and advocacy.",
                 "Encourage environmental responsibility and sustainable development.",
                 "Strengthen leadership capacity and civic engagement.",
                 "Foster knowledge exchange and collaborative action across borders."
               ]).map((bp, i) => (
                  <li key={i} className="flex items-start gap-4 bg-white p-4 rounded-xl border border-slate-200">
                    <HeartHandshake className="w-6 h-6 text-accent shrink-0" />
                    <span className="text-slate-700 leading-relaxed">{bp}</span>
                  </li>
               ))}
             </ul>
             <p className="text-slate-600 italic text-center p-6 bg-slate-100/50 rounded-2xl">
               {language === 'fr'
                 ? 'Ces partenariats renforcent la capacité de l\'organisation à s\'engager auprès de diverses communautés, à développer des programmes percutants et à contribuer aux efforts mondiaux qui promeuvent la paix, la dignité, la justice, l\'égalité et la durabilité environnementale.'
                 : 'These partnerships enhance the organization’s ability to engage diverse communities, develop impactful programs, and contribute to global efforts that promote peace, dignity, justice, equality, and environmental sustainability.'}
             </p>
           </div>
        </motion.div>

        {/* Partnership Statement */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-gradient-to-br from-[#004fb0] to-[#002f6c] border border-[#004fb0]/30 p-8 md:p-12 rounded-3xl text-center max-w-4xl mx-auto shadow-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
            {language === 'fr' ? 'Déclaration de Partenariat' : 'Partnership Statement'}
          </h2>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed mb-8 font-medium">
            {language === 'fr'
              ? 'UNIPUN Canada salue la collaboration avec les gouvernements, les établissements d\'enseignement, les communautés autochtones, les organisations de la société civile, les entreprises, les fondations philanthropiques, les organisations confessionnelles et les partenaires internationaux qui partagent un engagement envers l\'humanité, la paix, les droits de l\'homme, la gérance de l\'environnement et le développement durable.'
              : 'UNIPUN Canada welcomes collaboration with governments, educational institutions, Indigenous communities, civil society organizations, businesses, philanthropic foundations, faith-based organizations, and international partners that share a commitment to humanity, peace, human rights, environmental stewardship, and sustainable development.'}
          </p>
          <p className="text-white font-bold text-xl md:text-3xl italic tracking-wide">
            {language === 'fr'
              ? 'Ensemble, nous pouvons créer un changement positif significatif, mesurable et durable.'
              : 'Together, we can create meaningful, measurable, and lasting positive change.'}
          </p>
        </motion.div>

        {/* Chair Persons Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 relative"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[#004fb0] uppercase tracking-wide">
              {language === 'fr' ? 'PRÉSIDENTS' : 'CHAIR PERSON'}
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-12 mb-24">
            {chairPersons.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-6 md:gap-12 flex-col md:flex-row group"
              >
                <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-end">
                  <div className="w-48 h-48 md:w-64 md:h-64 object-contain">
                    <img 
                      src={person.image} 
                      alt={person.name}
                      className="w-full h-full object-contain drop-shadow-md rounded-xl"
                    />
                  </div>
                </div>
                <div className="w-full md:w-2/3 text-center md:text-left flex flex-col justify-center">
                  <h3 className="font-bold text-[#001744] text-xl md:text-2xl uppercase mb-2">
                    {person.name}
                  </h3>
                  {(language === 'fr' ? person.roles.fr : person.roles.en).map((role, rIndex) => (
                    <p key={rIndex} className="font-bold text-[#004fb0] text-sm md:text-base uppercase flex items-center justify-center md:justify-start">
                      {role}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>


        </div>

      </div>
    </div>
  );
}
