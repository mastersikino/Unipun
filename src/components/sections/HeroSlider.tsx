import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Globe as GlobeIcon, Shield, Users, Scale, HeartHandshake, Target } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export function HeroSlider({ scrollProgress }: { scrollProgress: number }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  const slides = [
    {
      title: t('hero.slide1.title'),
      subtitle: t('hero.slide1.subtitle'),
      description: t('hero.slide1.desc'),
      icon: <GlobeIcon className="w-8 h-8 text-accent" />,
      image: "/unpicslider.png"
    },
    {
      title: t('hero.slide2.title'),
      subtitle: t('hero.slide2.subtitle'),
      description: t('hero.slide2.desc'),
      icon: <Shield className="w-8 h-8 text-accent" />,
      image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: t('hero.slide3.title'),
      subtitle: t('hero.slide3.subtitle'),
      description: t('hero.slide3.desc'),
      icon: <Users className="w-8 h-8 text-accent" />,
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: t('hero.slide4.title'),
      subtitle: t('hero.slide4.subtitle'),
      description: t('hero.slide4.desc'),
      icon: <Scale className="w-8 h-8 text-accent" />,
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: t('hero.slide5.title'),
      subtitle: t('hero.slide5.subtitle'),
      description: t('hero.slide5.desc'),
      icon: <HeartHandshake className="w-8 h-8 text-accent" />,
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: t('hero.slide6.title'),
      subtitle: t('hero.slide6.subtitle'),
      description: t('hero.slide6.desc'),
      icon: <Target className="w-8 h-8 text-accent" />,
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Fade out hero text as we scroll down
  const opacity = Math.max(1 - scrollProgress * 3, 0);
  const pointerEvents = scrollProgress > 0.3 ? 'none' : 'auto';

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-50">
      
      {/* Slider Background Images */}
      {slides.map((slide, idx) => (
        <div
          key={`bg-${idx}`}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Dark overlay to maintain text readability over complex images */}
          <div className="absolute inset-0 bg-slate-900/40 z-10" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </div>
      ))}

      {/* Fallback 2D Background Globe to replace R3F Canvas */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-screen flex items-center justify-center">
        <motion.div 
          className="w-[60vh] h-[60vh] rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(186, 230, 253, 0.4), rgba(4, 120, 87, 0.1) 60%, transparent 80%)',
            boxShadow: '0 0 100px 20px rgba(186, 230, 253, 0.1)',
            y: scrollProgress * -200,
            x: 50 - (Math.min(scrollProgress * 50, 50)),
            scale: Math.min(0.8 + scrollProgress * 2, 2.5)
          }}
        />
      </div>

      {/* Slider Content overlay */}
      <motion.div 
        className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:px-24 max-w-7xl mx-auto"
        style={{ opacity, pointerEvents }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-secondary/10 rounded-2xl backdrop-blur-md border border-secondary/20">
                {slides[currentSlide].icon}
              </div>
              <span className="font-mono text-accent text-sm tracking-widest uppercase font-semibold">
                {slides[currentSlide].subtitle}
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 text-white text-balance">
              {slides[currentSlide].title}
            </h1>
            
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl text-balance">
              {slides[currentSlide].description}
            </p>

            <div className="mt-10 flex items-center gap-6">
              <button className="group relative px-8 py-4 bg-secondary text-white font-medium rounded-full overflow-hidden transition-all hover:bg-opacity-90 flex items-center gap-2">
                <span className="relative z-10">{t('hero.discover')}</span>
                <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-6 md:left-24 flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                idx === currentSlide ? 'w-12 bg-accent' : 'w-4 bg-slate-600 hover:bg-slate-500'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">{t('hero.explore')}</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-slate-400 to-transparent" />
      </motion.div>
    </div>
  );
}
