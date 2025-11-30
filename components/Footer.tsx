import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-md border-t border-gray-200/50 dark:border-zinc-800/50 text-center relative z-10">
      <div className="container mx-auto px-6">
        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
          © {new Date().getFullYear()} Ankit Kumar. All rights reserved.
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
          Built with React, Next.js, TailwindCSS & Three.js
        </p>
      </div>
    </footer>
  );
};

export default Footer;