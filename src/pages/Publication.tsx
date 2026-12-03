import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const galleryImages = [
  { id: 1, src: '/pub-1.JPG', alt: 'Gallery Image 1' },
  { id: 2, src: '/pub-10.JPG', alt: 'Gallery Image 2' },
  { id: 3, src: '/pub-11.JPG', alt: 'Gallery Image 3' },
  { id: 4, src: '/pub-12.JPG', alt: 'Gallery Image 4' },
  { id: 5, src: '/pub-13.JPG', alt: 'Gallery Image 5' },
  { id: 6, src: '/pub-14.JPG', alt: 'Gallery Image 6' },
  { id: 7, src: '/pub-15.JPG', alt: 'Gallery Image 7' },
  { id: 8, src: '/pub-16.JPG', alt: 'Gallery Image 8' },
  { id: 9, src: '/pub-17.JPG', alt: 'Gallery Image 9' },
  { id: 10, src: '/pub-2.JPG', alt: 'Gallery Image 10' },
  { id: 11, src: '/pub-3.JPG', alt: 'Gallery Image 11' },
  { id: 12, src: '/pub-4.JPG', alt: 'Gallery Image 12' },
  { id: 13, src: '/pub-5.JPG', alt: 'Gallery Image 13' },
  { id: 14, src: '/pub-6.JPG', alt: 'Gallery Image 14' },
  { id: 15, src: '/pub-7.JPG', alt: 'Gallery Image 15' },
  { id: 16, src: '/pub-9.JPG', alt: 'Gallery Image 16' },
  { id: 17, src: '/publication1.jpg', alt: 'Gallery Image 17' },
  { id: 18, src: '/publication2.jpg', alt: 'Gallery Image 18' },
  { id: 19, src: '/publication3.jpg', alt: 'Gallery Image 19' },
];

export function Publication() {
  const { t } = useLanguage();

  return (
    <div className="pt-48 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#004fb0] font-mono tracking-widest uppercase text-sm mb-4 block">{t('pub.subtitle')}</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            {t('pub.title')}
          </h1>
          <div className="w-24 h-1 bg-[#004fb0] rounded-full mx-auto mb-8"></div>
          <p className="text-slate-600 text-lg leading-relaxed">
            {t('pub.desc')}
          </p>
        </motion.div>

        {/* Gallery Section */}
        <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-xl max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-[#004fb0]/10 rounded-full flex items-center justify-center text-[#004fb0] shrink-0">
              <Camera size={24} />
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">{t('pub.gallery')}</h2>
              <p className="text-slate-500 font-mono tracking-widest uppercase text-xs mt-1">{t('pub.photoHighlights')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="relative group overflow-hidden rounded-2xl bg-slate-100 aspect-square border border-slate-200"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white">
                    <p className="font-semibold">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
