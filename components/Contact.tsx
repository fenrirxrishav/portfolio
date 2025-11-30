import React from 'react';
import { Mail, Github } from 'lucide-react';

interface ContactProps {
  email: string;
  github: string;
}

const Contact: React.FC<ContactProps> = ({ email, github }) => {
  return (
    <section id="contact" className="py-32 relative z-10 min-h-[50vh] flex items-center">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <div className="bg-gradient-to-b from-zinc-900/80 to-black/80 backdrop-blur-2xl p-12 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">INITIATE <span className="text-cyan-500">CONTACT</span></h2>

          <p className="text-xl text-zinc-400 mb-12 font-light">
            Ready to collaborate on the next generation of AI & Software?
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a 
              href={`mailto:${email}`} 
              className="flex items-center gap-3 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-all shadow-lg shadow-cyan-500/20 w-full md:w-auto justify-center"
            >
              <Mail className="w-5 h-5" />
              <span>SEND TRANSMISSION</span>
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition-all border border-white/10 w-full md:w-auto justify-center"
            >
              <Github size={20} />
              <span>GITHUB REPO</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;