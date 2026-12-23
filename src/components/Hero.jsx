import React from 'react';
import { FileDown, Send } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { personalData } from '../data/portfolio';

export default function Hero({ scrollToSection }) {
  return (
    <section
      id="hero"
      className="relative min-h-[86vh] pt-28 pb-16 flex items-center justify-center bg-transparent"
      aria-label="Hero"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm text-slate-600 dark:text-neutral-400 hero-enter delay-1">
              {personalData.location} &bull; Lulusan Teknik Informatika 2026
            </p>

            <div className="space-y-2 hero-enter delay-2">
              <h1 className="font-heading text-6xl sm:text-7xl md:text-8xl text-slate-900 dark:text-white tracking-tight uppercase leading-[0.95]">
                {personalData.name}
              </h1>
              <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400 tracking-wide">
                Junior Software Engineer &bull; Web Developer
              </p>
            </div>

            <p className="text-slate-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl hero-enter delay-3">
              Fresh graduate S1 Teknik Informatika Universitas Dian Nusantara dengan fokus pada{' '}
              <strong className="text-slate-900 dark:text-white font-medium">React &amp; Tailwind CSS</strong> di sisi frontend serta{' '}
              <strong className="text-slate-900 dark:text-white font-medium">Laravel, PHP Native, dan MySQL</strong> di sisi backend.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 hero-enter delay-4">
              <a
                href={personalData.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white glass-btn-primary"
              >
                <FileDown className="w-4 h-4" />
                <span>Download CV</span>
              </a>

              <a
                href={personalData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white glass-btn"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white glass-btn"
              >
                <Send className="w-4 h-4" />
                <span>Kontak</span>
              </button>
            </div>
          </div>

          {/* Right Column: Simple Glossy Profile Photo (5 cols) */}
          <div className="lg:col-span-5 flex justify-center hero-enter-scale delay-2">
            <div className="w-full max-w-sm rounded-2xl p-2 glass-photo overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <div className="aspect-[4/5] rounded-xl bg-slate-200/70 dark:bg-neutral-900/60 overflow-hidden">
                <img
                  src={personalData.profilePhoto}
                  alt={personalData.name}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
