import React from 'react';
import { AboutConfig } from '../types';
import { motion } from 'framer-motion';

interface AboutProps {
  data: AboutConfig;
}

const About: React.FC<AboutProps> = ({ data }) => {
  return (
    <section id="about" className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-black/40 backdrop-blur-md p-10 md:p-16 rounded-3xl border border-white/10 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full"></div>
          
          <div className="relative z-10 grid md:grid-cols-[1fr,2fr] gap-12">
            <div>
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight">ABOUT<br/><span className="text-zinc-500">ME.</span></h2>
              <div className="w-12 h-1 bg-cyan-500 mb-8"></div>
              <p className="text-zinc-400 font-mono text-xs leading-relaxed">
                LOCATION: GWALIOR, IN<br/>
                ORIGIN: BIHAR, IN<br/>
                STATUS: B.TECH STUDENT
              </p>
            </div>

            <div className="prose prose-lg prose-invert text-zinc-300">
              {data.paragraphs.map((paragraph, index) => (
                <p key={index} className="mb-6 text-lg leading-relaxed font-light">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;