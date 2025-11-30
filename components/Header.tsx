import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { SiteConfig } from '../types';

interface HeaderProps {
  site: SiteConfig;
}

const navLinks = [
  { name: 'HOME', href: '#hero' },
  { name: 'ABOUT', href: '#about' },
  { name: 'WORKS', href: '#projects' },
  { name: 'JOURNEY', href: '#journey' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'CONTACT', href: '#contact' },
];

const Header: React.FC<HeaderProps> = ({ site }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 py-4 md:py-6">
      <div 
        className={`max-w-7xl mx-auto rounded-full border transition-all duration-300 ${
          scrolled 
            ? 'bg-black/60 border-white/10 backdrop-blur-xl shadow-lg shadow-cyan-500/5' 
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="px-6 py-3 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 text-lg font-bold text-white tracking-tighter group">
            <div className="p-1.5 bg-white text-black rounded-full group-hover:bg-cyan-400 transition-colors">
              <Terminal size={14} strokeWidth={3} />
            </div>
            <span>ANKIT<span className="text-cyan-400">.</span>DEV</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-xs font-mono text-zinc-500">AVAILABLE</span>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl z-50">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-bold text-zinc-300 hover:text-cyan-400 hover:pl-2 transition-all"
              onClick={() => setIsOpen(false)}
            >
              // {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;