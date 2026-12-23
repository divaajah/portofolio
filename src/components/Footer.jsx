import React from 'react';
import { personalData } from '../data/portfolio';

export default function Footer({ scrollToSection }) {
  return (
    <footer className="relative z-10 py-6 glass-nav border-b-0 border-t border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-neutral-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Copyright */}
        <div>
          <span>&copy; {new Date().getFullYear()} {personalData.name}</span>
        </div>

        {/* Right: Quick jump links */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => scrollToSection('hero')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('profile')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Profil
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Proyek
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Kontak
          </button>
        </div>

      </div>
    </footer>
  );
}
