import React from 'react';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

interface ProjectsGridProps {
  projects: Project[];
}

const ProjectsGrid: React.FC<ProjectsGridProps> = ({ projects }) => {
  return (
    <section id="projects" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
              SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">WORKS</span>
            </h2>
            <p className="text-zinc-400 font-mono text-sm tracking-wider">
              // ENGINEERING & CREATIVE EXPERIMENTS
            </p>
          </div>
          <div className="hidden md:block w-32 h-[1px] bg-zinc-700 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;