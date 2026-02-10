import React from 'react';
import About from '../components/About.tsx';
import Education from '../components/Education.tsx';
import { motion, useScroll, useTransform } from 'framer-motion';

const AboutPage: React.FC = () => {
  const profileImageUrl = "https://lh3.googleusercontent.com/d/1b2vQfJi0pf9Xb-gbDVYZwgJc8V1NA41V";
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, -60]);
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0.5]);

  return (
    <div className="space-y-24 md:space-y-32 pt-12 md:pt-16 relative overflow-hidden px-4">
      {/* Page Header Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 relative z-10"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="inline-block px-4 py-1.5 bg-white/5 backdrop-blur-md rounded-full mb-6 border border-white/10"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-black text-blue-500">The Architect's Story</span>
        </motion.div>
        <h1 className="text-5xl md:text-8xl font-black font-display tracking-tight mb-6 leading-[1.1]">
          Beyond the <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Logic</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-xl font-light leading-relaxed px-4">
          The technical journey of an engineer merging mathematical precision with digital artistry.
        </p>
      </motion.div>

      {/* Cinematic Profile Hero - Fully Responsive */}
      <motion.div
        style={{ opacity: opacityFade }}
        className="max-w-6xl mx-auto px-2 sm:px-6 relative"
      >
        <div className="relative group">
          <div className="absolute -inset-10 bg-blue-600/5 rounded-full blur-[100px] opacity-30 animate-pulse-slow"></div>
          
          <div className="relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border border-white/10 bg-[#030712] shadow-2xl flex items-center justify-center p-4 md:p-8">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
            
            <motion.div 
              style={{ y: yParallax }}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1.2 }}
              className="relative z-10 h-full w-full flex items-center justify-center pt-8 sm:pt-16 md:pt-20"
            >
              <img 
                src={profileImageUrl} 
                alt="Mominur Islam Roby" 
                className="h-[120%] sm:h-[130%] md:h-[140%] w-full object-contain drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent pointer-events-none z-20"></div>
            
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-30 flex items-center gap-3">
              <div className="w-8 md:w-12 h-[2px] bg-blue-500/50 rounded-full"></div>
              <span className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] font-black text-white opacity-40">Engineering Perspective</span>
            </div>
          </div>
        </div>
      </motion.div>
      
      <div className="relative z-10">
        <About />
      </div>
      
      <div className="py-16 md:py-20 border-t border-white/5 relative z-10">
        <Education />
      </div>
    </div>
  );
};

export default AboutPage;