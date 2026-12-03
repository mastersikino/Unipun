import React from 'react';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, EffectCards, Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';

export function AhaSlider() {
  return (
    <section className="relative py-24 bg-slate-900 border-t border-slate-800 overflow-hidden">
      {/* Immersive background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900/80 to-slate-900 z-0"></div>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <span className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 block">Visualizing Global Change</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Our Impact in Motion</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Experience an immersive perspective of our field actions, global initiatives, and narratives shaping human rights around the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            
          {/* Slider 1: 3D Coverflow */}
          <div className="w-full flex-col flex items-center">
            <h3 className="text-2xl font-bold text-slate-100 mb-8 font-display flex items-center gap-3">
              <span className="w-8 h-px bg-blue-500"></span>
              Field Operations
              <span className="w-8 h-px bg-blue-500"></span>
            </h3>
            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'}
              coverflowEffect={{
                rotate: 30,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
              }}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: true }}
              modules={[EffectCoverflow, Autoplay, Pagination]}
              className="w-full max-w-md aspect-square py-12"
              style={{ paddingBottom: '3rem', '--swiper-pagination-color': '#3b82f6' } as any}
            >
              {[
                { src: "/event1.jpg", alt: "Field Event" },
                { src: "/event2.jpg", alt: "Community Gathering" },
                { src: "/event3.jpg", alt: "Humanitarian Aid" },
                { src: "/event4.jpg", alt: "Conference" },
                { src: "/team1.jpg", alt: "Meeting" },
                { src: "/team2.jpg", alt: "Action" }
              ].map((img, index) => (
                <SwiperSlide key={index} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl xl:max-w-[280px] max-w-[240px]">
                  <img src={img.src} alt={img.alt} className={`w-full h-full object-cover aspect-[4/5] ${img.src.includes('USDIRMeeting') ? 'object-top' : 'object-center'}`} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Slider 2: 3D Cards */}
          <div className="w-full flex-col flex items-center">
            <h3 className="text-2xl font-bold text-slate-100 mb-8 font-display flex items-center gap-3">
              <span className="w-8 h-px bg-blue-500"></span>
              Global Publications
              <span className="w-8 h-px bg-blue-500"></span>
            </h3>
            <Swiper
              effect={'cards'}
              grabCursor={true}
              autoplay={{ delay: 3000, disableOnInteraction: false, reverseDirection: true }}
              modules={[EffectCards, Autoplay]}
              className="w-[240px] xl:w-[280px] aspect-[4/5] py-4"
            >
              {[
                { src: "/pub-1.JPG", alt: "Publication 1" },
                { src: "/pub-2.JPG", alt: "Publication 2" },
                { src: "/pub-3.JPG", alt: "Publication 3" },
                { src: "/pub-4.JPG", alt: "Publication 4" },
                { src: "/pub-5.JPG", alt: "Publication 5" },
                { src: "/pub-6.JPG", alt: "Publication 6" }
              ].map((img, index) => (
                <SwiperSlide key={index} className="rounded-2xl overflow-hidden border border-slate-700 shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-slate-800">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover object-center" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          
        </div>
      </div>
    </section>
  );
}
