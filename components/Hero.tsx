import React from 'react';
import { HeroConfig } from '../types';
import { ArrowDown, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  data: HeroConfig;
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden pointer-events-none">
      <div className="container mx-auto px-6 relative z-10 text-center pointer-events-auto">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-block mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-900/10 backdrop-blur-md text-cyan-400 text-sm font-mono tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            SYSTEM ONLINE
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50 mb-6 drop-shadow-2xl mix-blend-overlay"
        >
          {data.title.replace("Hi, I'm ", "")}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-cyan-400 mb-8 font-mono bg-black/30 backdrop-blur-sm p-2 rounded">
            {'<'} {data.subtitle} {'/>'}
          </h2>
          
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-12 font-light border-l-2 border-cyan-500/50 pl-6 text-left bg-black/20 backdrop-blur-sm py-2 pr-2 rounded-r-lg">
            {data.short}
          </p>
          
          <div className="flex flex-wrap gap-6 justify-center">
            <a 
              href="#projects"
              className="group relative px-8 py-4 bg-white text-black font-bold text-lg tracking-wider overflow-hidden rounded-sm hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                VIEW WORK <ArrowDown className="group-hover:translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-cyan-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-0"></div>
            </a>

            <a 
              href="#contact"
              className="group px-8 py-4 border border-white/20 bg-black/50 backdrop-blur-md text-white font-bold text-lg tracking-wider hover:bg-white/10 transition-colors rounded-sm"
            >
              <span className="flex items-center gap-2">
                CONTACT_ME <Mail className="w-5 h-5" />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-cyan-500/70">SCROLL TO EXPLORE</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-cyan-500 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;