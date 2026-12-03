import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage, Language } from '../../context/LanguageContext';

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { 
      name: t('nav.whoWeAre'), 
      path: '#',
      dropdown: [
        { name: t('nav.president'), path: '/founder' },
        { name: t('nav.corporateInfo'), path: '/corporate' },
        { name: t('nav.directors'), path: '/leadership' },
        { name: t('nav.mission'), path: '/about' },
        { name: t('nav.awards'), path: '/awards' },
        { name: t('nav.contact'), path: '/contact' },
      ]
    },
    { 
      name: t('nav.goals'), 
      path: '#',
      dropdown: [
        { name: t('nav.dashboards'), path: '/dashboard' },
        { name: t('nav.initiatives'), path: '/initiatives' },
      ]
    },
    { name: t('nav.publication'), path: '/publication' },
    { 
      name: t('nav.newsEvents'), 
      path: '#',
      dropdown: [
        { name: t('nav.latestNews'), path: '/news' },
        { name: t('nav.events'), path: '/events' },
      ]
    },
    { 
      name: t('nav.getInvolved'), 
      path: '#',
      dropdown: [
        { name: t('nav.membership'), path: '/membership' },
        { name: t('nav.careers'), path: '/careers' },
      ]
    },
    { name: t('nav.partnerships'), path: '/partnerships' },
  ];

  const isHomePage = location.pathname === '/';
  const isTransparent = isHomePage && !scrolled;

  const renderDesktopLink = (item: any) => {
    const isCurrentPath = location.pathname === item.path || (item.dropdown && item.dropdown.some((d: any) => d.path === location.pathname));
    
    // Dynamic text colors based on background
    const textColor = isTransparent 
      ? (isCurrentPath ? 'text-white font-bold' : 'text-slate-200 hover:text-white')
      : (isCurrentPath ? 'text-[#005bbb] font-bold' : 'text-slate-900 hover:text-[#005bbb]');

    if (item.dropdown) {
      return (
        <div key={item.name} className="relative group/nav py-4">
          <button className={`text-sm font-semibold transition-colors flex items-center gap-1 ${textColor}`}>
            {item.name}
            <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </button>
          
          <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto transition-all duration-200 z-50">
            <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-64 overflow-hidden py-2 flex flex-col">
              {item.dropdown.map((subItem: any) => (
                <Link
                  key={subItem.name}
                  to={subItem.path}
                  className={`px-5 py-2.5 text-sm font-medium transition-colors ${
                    location.pathname === subItem.path ? 'bg-slate-50 text-[#005bbb]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#005bbb]'
                  }`}
                >
                  {subItem.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <Link 
        key={item.name} 
        to={item.path} 
        className={`text-sm font-semibold transition-colors relative group py-4 ${textColor}`}
      >
        {item.name}
        <span className={`absolute bottom-2 left-0 h-0.5 bg-white transition-all ${
          location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
        }`} />
      </Link>
    );
  };

  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  const renderMobileLink = (item: any) => {
    if (item.dropdown) {
      const isExpanded = expandedMobileItem === item.name;
      return (
        <div key={item.name} className="flex flex-col">
          <button 
            onClick={() => setExpandedMobileItem(isExpanded ? null : item.name)}
            className="flex items-center justify-between text-lg font-semibold text-slate-700 py-1"
          >
            {item.name}
            <svg className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </button>
          
          {isExpanded && (
            <div className="flex flex-col pl-4 mt-3 gap-4 border-l-2 border-slate-100">
              {item.dropdown.map((subItem: any) => (
                <Link
                  key={subItem.name}
                  to={subItem.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium ${
                    location.pathname === subItem.path ? 'text-[#005bbb]' : 'text-slate-700'
                  }`}
                >
                  {subItem.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link 
        key={item.name} 
        to={item.path} 
        onClick={() => setMobileMenuOpen(false)}
        className={`text-lg font-semibold py-1 ${
          location.pathname === item.path ? 'text-[#005bbb]' : 'text-slate-900'
        }`}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || location.pathname !== '/' ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="w-full px-2 lg:px-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 sm:gap-3 z-10 shrink-0 min-w-0">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-14 lg:h-14 xl:w-16 xl:h-16 bg-transparent flex items-center justify-center shrink-0 ml-1 lg:ml-2">
            <img 
              src="/unipun-canada-logo.png" 
              alt="UNIPUN Canada" 
              className="w-full h-full object-contain relative z-10 drop-shadow-md" 
              onError={(e) => { e.currentTarget.style.display = 'none'; }} 
            />
          </div>
          <div className="flex flex-col">
            <span className={`font-bold leading-tight text-[11px] sm:text-[12px] md:text-[13px] lg:text-[12px] xl:text-[14px] transition-colors whitespace-nowrap ${isTransparent ? 'text-white drop-shadow-md' : 'text-[#004fb0]'}`} style={{ fontFamily: '"Times New Roman", Times, serif' }}>
              United Nature International Peace UNIPUN (Canada)
            </span>
          </div>
        </Link>

        {/* Desktop Nav and Donate Button */}
        <div className="hidden lg:flex items-center justify-end flex-1 gap-2 xl:gap-4 px-2 xl:px-4">
          <nav className="flex items-center gap-2 xl:gap-4">
            {navLinks.map(renderDesktopLink)}
          </nav>
          
          <div className="flex items-center bg-slate-100/10 rounded-full p-1 ml-2">
            <button 
              onClick={() => setLanguage('en')} 
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${language === 'en' ? 'bg-[#004fb0] text-white' : (isTransparent ? 'text-white hover:bg-white/20' : 'text-slate-700 hover:bg-slate-200')}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('fr')} 
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${language === 'fr' ? 'bg-[#004fb0] text-white' : (isTransparent ? 'text-white hover:bg-white/20' : 'text-slate-700 hover:bg-slate-200')}`}
            >
              FR
            </button>
          </div>

          <Link to="/donate" className="px-3 xl:px-5 py-2 xl:py-2.5 font-bold text-sm rounded-full transition-all bg-[#004fb0] text-white hover:bg-[#003b86] shadow-md hover:shadow-lg hover:-translate-y-0.5 shrink-0 z-10 ml-2 whitespace-nowrap">
            {t('nav.donate')}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 shrink-0 z-10 lg:hidden">
          <button 
            className={`p-2 transition-colors shrink-0 ${isTransparent ? 'text-white hover:text-white/80' : 'text-slate-900 hover:text-secondary'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 py-6 px-6 shadow-xl flex flex-col gap-6 max-h-[85vh] overflow-y-auto"
        >
          {navLinks.map(renderMobileLink)}
          
          <div className="flex items-center justify-center gap-4 mt-2">
            <button 
              onClick={() => { setLanguage('en'); setMobileMenuOpen(false); }} 
              className={`px-6 py-2 rounded-full font-bold transition-colors ${language === 'en' ? 'bg-[#004fb0] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              English
            </button>
            <button 
              onClick={() => { setLanguage('fr'); setMobileMenuOpen(false); }} 
              className={`px-6 py-2 rounded-full font-bold transition-colors ${language === 'fr' ? 'bg-[#004fb0] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              Français
            </button>
          </div>

          <Link to="/donate" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-3 bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-xl">
            {t('nav.donate')}
          </Link>
        </motion.div>
      )}
    </motion.header>
  );
}
