import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, defaultText?: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.whoWeAre': 'Who We Are',
    'nav.president': 'President',
    'nav.corporateInfo': 'Corporate Info',
    'nav.directors': 'Directors',
    'nav.mission': 'Our Mission & Vision',
    'nav.awards': 'Award & Global Recognition',
    'nav.contact': 'Contact Us',
    'nav.goals': 'Our Goals',
    'nav.dashboards': 'Global Dashboards',
    'nav.initiatives': 'Initiatives',
    'nav.publication': 'Publication',
    'nav.newsEvents': 'News & Events',
    'nav.latestNews': 'Latest News',
    'nav.events': 'Events',
    'nav.getInvolved': 'Get Involved',
    'nav.membership': 'Membership Application',
    'nav.careers': 'Careers',
    'nav.partnerships': 'Partnerships',
    'nav.sponsorship': 'Sponsorship',
    'nav.donate': 'Donate',
    
    'hero.slide1.title': 'International Human Rights Commission',
    'hero.slide1.subtitle': 'UNIPHQ',
    'hero.slide1.desc': 'Advancing global peace, defending fundamental human rights, and building resilient communities across borders.',
    'hero.slide2.title': 'Canada Committee',
    'hero.slide2.subtitle': 'National Chapter',
    'hero.slide2.desc': 'Spearheading regional initiatives, fostering diplomatic relations, and ensuring localized humanitarian impact.',
    'hero.slide3.title': 'Global Inter-Governmental Action',
    'hero.slide3.subtitle': 'Worldwide Reach',
    'hero.slide3.desc': 'Collaborating with sovereign nations and intergovernmental organizations to establish sustainable development goals.',
    'hero.slide4.title': 'Equal Justice Structure',
    'hero.slide4.subtitle': 'Legal Advocacy',
    'hero.slide4.desc': 'Ensuring marginalized communities have access to fair legal representation and advocacy, firmly upholding the core tenet of equal justice.',
    'hero.slide5.title': 'Refugee Assistance',
    'hero.slide5.subtitle': 'Humanitarian Aid',
    'hero.slide5.desc': 'Partnering directly with local and international bodies including UNHCR to deliver proactive aid and operational support to displaced individuals.',
    'hero.slide6.title': 'Sustainable Development',
    'hero.slide6.subtitle': 'UN Global Compact',
    'hero.slide6.desc': 'Driving the implementation of the UN Sustainable Development Goals through localized efforts and collaborative international models.',
    'hero.discover': 'Discover Our Impact',
    'hero.explore': 'Explore',
    
    'footer.rights': '© {year} United Nature International Peace UNIPUN (Canada). All rights reserved.',
    
    'pub.subtitle': 'Our Work & Events',
    'pub.title': 'Publication & Events',
    'pub.desc': 'Highlights from our recent international summits, global advocacy work, and human rights advocacy events.',
    'pub.gallery': 'Event Gallery',
    'pub.photoHighlights': 'Photo Highlights',
    'pub.alt': 'Event Photo'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.whoWeAre': 'Qui Sommes-Nous',
    'nav.president': 'Président',
    'nav.corporateInfo': 'Info Entreprise',
    'nav.directors': 'Directeurs',
    'nav.mission': 'Notre Mission & Vision',
    'nav.awards': 'Prix & Reconnaissance Mondiale',
    'nav.contact': 'Contactez-Nous',
    'nav.goals': 'Nos Objectifs',
    'nav.dashboards': 'Tableaux de Bord',
    'nav.initiatives': 'Initiatives',
    'nav.publication': 'Publications',
    'nav.newsEvents': 'Actualités & Événements',
    'nav.latestNews': 'Dernières Actualités',
    'nav.events': 'Événements',
    'nav.getInvolved': 'Impliquez-vous',
    'nav.membership': 'Demande d\'Adhésion',
    'nav.careers': 'Carrières',
    'nav.partnerships': 'Partenariats',
    'nav.sponsorship': 'Parrainage',
    'nav.donate': 'Faire un don',
    
    'hero.slide1.title': 'Commission Internationale des Droits de l\'Homme',
    'hero.slide1.subtitle': 'UNIPHQ',
    'hero.slide1.desc': 'Faire progresser la paix mondiale, défendre les droits humains et bâtir des communautés.',
    'hero.slide2.title': 'Comité du Canada',
    'hero.slide2.subtitle': 'Chapitre National',
    'hero.slide2.desc': 'Mener des initiatives régionales, favoriser les relations diplomatiques et assurer un impact.',
    'hero.slide3.title': 'Action Intergouvernementale Mondiale',
    'hero.slide3.subtitle': 'Portée Mondiale',
    'hero.slide3.desc': 'Collaborer avec les nations pour établir des objectifs de développement durable.',
    'hero.slide4.title': 'Structure de Justice Équitable',
    'hero.slide4.subtitle': 'Plaidoyer Juridique',
    'hero.slide4.desc': 'Garantir aux communautés marginalisées l\'accès à une représentation juridique équitable.',
    'hero.slide5.title': 'Assistance aux Réfugiés',
    'hero.slide5.subtitle': 'Aide Humanitaire',
    'hero.slide5.desc': 'S\'associer aux organismes pour fournir une aide proactive aux personnes déplacées.',
    'hero.slide6.title': 'Développement Durable',
    'hero.slide6.subtitle': 'Pacte Mondial de l\'ONU',
    'hero.slide6.desc': 'Stimuler la mise en œuvre des objectifs de l\'ONU par le biais d\'efforts localisés.',
    'hero.discover': 'Découvrez Notre Impact',
    'hero.explore': 'Explorer',
    
    'footer.rights': '© {year} United Nature International Peace UNIPUN (Canada). Tous droits réservés.',
    
    'pub.subtitle': 'Notre Travail & Événements',
    'pub.title': 'Publications & Événements',
    'pub.desc': 'Faits saillants de nos récents sommets, notre travail de plaidoyer et nos événements.',
    'pub.gallery': 'Galerie d\'événements',
    'pub.photoHighlights': 'Photos Marquantes',
    'pub.alt': 'Photo d\'événement'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, defaultText?: string) => {
    return translations[language][key] || defaultText || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
