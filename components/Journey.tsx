import React from 'react';
import { JourneyItem } from '../types';

interface JourneyProps {
  items: JourneyItem[];
}

const Journey: React.FC<JourneyProps> = ({ items }) => {
  return (
    <section id="journey" className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-black text-white mb-16 text-center">TIMELINE</h2>

        <div className="relative border-l border-zinc-800 ml-3 md:ml-0 space-y-16">
          {items.map((item, index) => (
            <div key={index} className="relative pl-12 md:pl-16 group">
              {/* Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-zinc-700 border border-black group-hover:bg-cyan-400 group-hover:scale-150 transition-all duration-300 shadow-[0_0_10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <span className="text-sm font-mono text-zinc-500 font-medium shrink-0 mt-1 sm:mt-0 bg-zinc-900 px-3 py-1 rounded border border-white/5">
                  {item.period}
                </span>
              </div>
              
              {item.details && (
                <p className="text-zinc-400 font-medium mt-2">
                  <span className="text-xs font-mono uppercase text-zinc-600 mr-2">Performance</span>
                  <span className="text-white">{item.details}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;