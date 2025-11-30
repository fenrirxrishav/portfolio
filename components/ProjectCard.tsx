import React from 'react';
import { Project } from '../types';
import { Github, ExternalLink, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-full"
    >
      {/* Card Background with Glassmorphism and Neon Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-800/50 to-zinc-900/50 backdrop-blur-xl rounded-xl border border-white/5 transition-all duration-300 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"></div>
      
      <div className="relative p-8 flex flex-col h-full z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-zinc-900/80 rounded-lg border border-white/10 group-hover:border-cyan-500/30 transition-colors">
            <Code2 className="text-cyan-400" size={24} />
          </div>
          <div className="flex gap-4">
             {project.github && (
              <a 
                href={project.github}
                target="_blank"
                rel="noopener noreferrer" 
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
             )}
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-zinc-500">{project.year}</span>
          <div className="h-[1px] bg-zinc-800 flex-grow"></div>
        </div>

        <p className="text-zinc-300 mb-6 leading-relaxed flex-grow text-sm">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-2 py-1 text-[10px] uppercase tracking-wider font-mono font-bold rounded bg-zinc-800/80 text-cyan-200/70 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;