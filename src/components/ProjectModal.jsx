import React, { useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  Check, 
  AlertCircle,
  Cpu,
  Workflow,
  TrendingUp,
  FileCode
} from 'lucide-react';
import { GithubIcon, FigmaIcon } from './BrandIcons';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const { caseStudy } = project;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm modal-backdrop-enter"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col glass-modal rounded-2xl overflow-hidden z-10 modal-dialog-enter">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-900/10 dark:border-white/10">
          <span className="text-xs font-medium text-slate-700 dark:text-neutral-300">
            Detail Proyek
          </span>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 dark:bg-blue-950 border border-blue-500/30 dark:border-blue-800">
              {project.category}
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-neutral-900 transition-colors"
              aria-label="Tutup modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-6 space-y-6 text-slate-700 dark:text-neutral-200">
          
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-red-600 dark:text-red-400 font-medium">
              {project.client ? `Klien: ${project.client}` : 'Proyek Mandiri & Riset'} &bull; Tahun {project.year}
            </span>
            <h3 className="font-heading text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-wide">
              {project.title}
            </h3>
            <p className="text-slate-500 dark:text-neutral-400 text-xs sm:text-sm font-mono">
              {project.subtitle}
            </p>
          </div>

          {/* Visual Preview */}
          <div className="rounded-lg overflow-hidden border border-slate-900/10 dark:border-neutral-800 bg-slate-200 dark:bg-neutral-950 aspect-[16/9]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md font-mono text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Buka Live Demo</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono text-xs text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white glass-btn transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source Code GitHub</span>
              </a>
            )}

            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono text-xs text-purple-700 dark:text-purple-300 glass-btn hover:border-purple-500/50 transition-colors"
              >
                <FigmaIcon className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400" />
                <span>Lihat di Figma</span>
              </a>
            )}
          </div>

          {/* 6-Stage Case Study */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            
            {/* 1. Problem */}
            <div className="p-4 rounded-xl glass-subtle space-y-1.5">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400" />
                <span>Masalah</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-neutral-300 leading-relaxed">
                {caseStudy?.problem}
              </p>
            </div>

            {/* 2. Solution */}
            <div className="p-4 rounded-xl glass-subtle space-y-1.5">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Solusi</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-neutral-300 leading-relaxed">
                {caseStudy?.solution}
              </p>
            </div>

          </div>

          {/* 3. My Role */}
          <div className="p-4 rounded-xl glass-subtle space-y-1.5">
            <div className="flex items-center gap-2 text-slate-900 dark:text-neutral-200 text-xs font-semibold">
              <Workflow className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Peran Saya</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-neutral-300 leading-relaxed">
              {caseStudy?.myRole}
            </p>
          </div>

          {/* 4. Tech Stack */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-800 dark:text-neutral-300 text-xs font-semibold">
              <FileCode className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Tech Stack</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="font-mono text-xs px-2.5 py-0.5 rounded-md glass-subtle text-slate-700 dark:text-neutral-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 5. Key Features */}
          {caseStudy?.keyFeatures && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-800 dark:text-neutral-300 text-xs font-semibold">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Fitur Utama</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {caseStudy.keyFeatures.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="flex items-start gap-2 p-2.5 rounded-lg glass-subtle text-xs text-slate-700 dark:text-neutral-300"
                  >
                    <span className="text-blue-600 dark:text-blue-400">✓</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Results */}
          <div className="p-4 rounded-xl glass-subtle space-y-1.5">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-semibold">
              <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Hasil</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-neutral-300 leading-relaxed">
              {caseStudy?.results}
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-900/10 dark:border-white/10 bg-slate-900/[0.02] dark:bg-white/[0.03] flex items-center justify-between text-xs font-mono">
          <span className="text-slate-500 dark:text-neutral-500">
            Diva Maulana Ilham &bull; Junior Software Engineer
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-md glass-btn text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white"
          >
            Tutup (ESC)
          </button>
        </div>

      </div>
    </div>
  );
}
