import React from 'react';
import { SkillsConfig } from '../types';
import { motion } from 'framer-motion';

interface SkillsListProps {
  data: SkillsConfig;
}

const SkillCategory: React.FC<{ title: string; skills: string[]; delay: number }> = ({ title, skills, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="bg-zinc-900/40 backdrop-blur-sm border border-white/5 p-6 rounded-xl hover:border-cyan-500/30 transition-colors group pointer-events-auto"
  >
    <h3 className="text-sm font-mono font-bold text-zinc-400 mb-6 uppercase tracking-wider group-hover:text-white transition-colors">
      {title}
    </h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1.5 text-sm font-medium text-zinc-300 bg-white/5 rounded border border-white/5 hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/30 transition-all cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const SkillsList: React.FC<SkillsListProps> = ({ data }) => {
  return (
    <section id="skills" className="py-32 relative z-10 pointer-events-none">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 text-center pointer-events-auto">
           <h2 className="text-4xl md:text-5xl font-black text-white mb-4">TECHNICAL <span className="text-cyan-500">ARSENAL</span></h2>
           <p className="text-zinc-500 font-mono">TOOLS & TECHNOLOGIES DEPLOYED</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCategory title="Languages" skills={data.programming} delay={0} />
          <SkillCategory title="ML & Data" skills={data.ml_and_data} delay={0.1} />
          <SkillCategory title="Vision & Realtime" skills={data.cv_and_realtime} delay={0.2} />
          <SkillCategory title="Web & Cloud" skills={data.web} delay={0.3} />
        </div>
      </div>
    </section>
  );
};

export default SkillsList;