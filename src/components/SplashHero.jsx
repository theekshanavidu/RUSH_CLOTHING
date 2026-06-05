import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function SplashHero({ onEnter }) {
  return (
    <div className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-black select-none">
      {/* Texture Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 scale-105 filter blur-[1px]"
        style={{ backgroundImage: `url('/fabric_bg.png')` }}
      />
      
      {/* Subtle Premium ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-gold/15 to-transparent rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-neutral-900/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-neutral-800/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Centerpiece Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg">
        {/* Animated RUSH Logo (No invert filter to keep original black/white/colors intact) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            duration: 1.8, 
            ease: [0.16, 1, 0.3, 1],
            delay: 0.2
          }}
          className="relative group mb-10"
        >
          {/* Custom golden halo back-glow for logo centerpiece */}
          <div className="absolute -inset-4 bg-gold/10 rounded-full blur-3xl scale-75 group-hover:scale-100 transition-transform duration-1000" />
          
          <motion.img 
            src="/logo.png" 
            alt="RUSH Logo" 
            className="w-72 md:w-96 h-auto relative z-10 drop-shadow-[0_0_40px_rgba(212,175,55,0.25)]"
            animate={{ 
              y: [0, -6, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Brand Slogan Tagline */}
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="text-[10px] md:text-xs font-semibold tracking-[0.45em] text-gray-400 uppercase leading-relaxed text-gradient"
        >
          Define Your Streetwear Legacy
        </motion.p>
      </div>

      {/* Pulsing Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer group"
        onClick={onEnter}
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-gray-500 group-hover:text-gold transition-colors duration-300 mb-2">
          Scroll to Enter
        </span>
        <motion.div
          animate={{ 
            y: [0, 8, 0] 
          }}
          transition={{ 
            duration: 1.8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="w-10 h-10 rounded-full flex items-center justify-center glass-panel-light border border-white/10 group-hover:border-gold/30 group-hover:bg-gold/5 transition-all duration-300"
        >
          <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-gold transition-colors duration-300" />
        </motion.div>
      </motion.div>

      {/* Decorative vertical border lines */}
      <div className="absolute left-8 bottom-0 top-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      <div className="absolute right-8 bottom-0 top-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
    </div>
  );
}
