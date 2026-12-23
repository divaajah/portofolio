import React, { useState } from 'react';
import { ExternalLink, Eye, ArrowUpRight } from 'lucide-react';
import { GithubIcon, FigmaIcon } from './BrandIcons';
import { projectsList } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filterOptions = [
    { label: 'Semua', value: 'Semua' },
    { label: 'Fullstack', value: 'Fullstack' },
    { label: 'UI/UX Design', value: 'UI-UX' },
    { label: 'Algoritma', value: 'Algoritma' },
  ];

  const filteredProjects = projectsList.filter((project) => {
    if (selectedFilter === 'Semua') return true;
    return (project.categories || [project.category]).includes(selectedFilter);
  });

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const featuredProject = filteredProjects.find((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section 
      id="projects" 
      className="py-20 relative bg-transparent border-t border-slate-900/[0.08] dark:border-white/[0.08]"
      aria-label="Karya dan Proyek Diva Maulana Ilham"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter Controls */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          
          <div className="space-y-1.5">
            <h2 className="font-heading text-4xl sm:text-5xl text-slate-900 dark:text-white tracking-tight uppercase">
              Proyek
            </h2>
            <p className="text-slate-600 dark:text-neutral-400 text-sm max-w-xl">
              Aplikasi web, implementasi algoritma, dan desain antarmuka Figma.
            </p>
          </div>

          {/* Minimalist Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-pill">
            {filterOptions.map((filter) => {
              const isActive = selectedFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setSelectedFilter(filter.value)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium transition-all ${
                    isActive
                      ? 'glass-btn-primary text-white font-semibold'
                      : 'text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

        </Reveal>

        {/* BENTO GRID */}
        <div key={selectedFilter} className="space-y-5 panel-enter">
          
          {/* 1. FEATURED PROJECT CARD */}
          {featuredProject && (
            <div className="portfolio-card rounded-2xl overflow-hidden p-6 sm:p-8">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Side (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 dark:border-blue-400/25 font-medium">
                      Skripsi
                    </span>
                    <span className="text-slate-500 dark:text-neutral-400">
                      {featuredProject.client} &bull; {featuredProject.year}
                    </span>
                  </div>

                  <h3 className="font-heading text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-wide leading-snug">
                    {featuredProject.title}
                  </h3>

                  <p className="text-slate-700 dark:text-neutral-300 text-sm leading-relaxed">
                    {featuredProject.summary}
                  </p>

                  <div className="p-3.5 rounded-xl glass-subtle text-xs font-mono text-slate-700 dark:text-neutral-300 space-y-1">
                    <p className="text-blue-600 dark:text-blue-400 font-semibold">METODE &amp; ALGORITMA UTAMA:</p>
                    <p className="text-slate-600 dark:text-neutral-400 text-[11px] leading-relaxed">
                      Rapid Application Development (RAD), Pemodelan UML, Mining Pola Menu Apriori (Support, Confidence, Lift Ratio), dan Black Box Testing.
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(featuredProject.tags || []).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-md glass-subtle text-slate-700 dark:text-neutral-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      onClick={() => handleOpenModal(featuredProject)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-semibold text-white glass-btn-primary"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Baca Studi Kasus</span>
                    </button>

                    {featuredProject.liveDemoUrl && (
                      <a
                        href={featuredProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white glass-btn"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white glass-btn"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>

                </div>

                {/* Right Side Mockup (5 cols) */}
                <div className="lg:col-span-5">
                  <div 
                    onClick={() => handleOpenModal(featuredProject)}
                    className="cursor-pointer relative rounded-xl overflow-hidden border border-slate-900/10 dark:border-white/10 shadow-[0_16px_38px_-14px_rgba(15,23,42,0.3)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.85)] bg-slate-200 dark:bg-neutral-900/60 aspect-[16/10] group"
                  >
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded bg-neutral-950 text-white font-mono text-xs font-medium border border-neutral-700 flex items-center gap-1.5">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        Buka Studi Kasus
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 2. REGULAR BENTO CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
            {regularProjects.map((project) => (
              <div
                key={project.id}
                className="portfolio-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Mockup Preview */}
                  <div 
                    onClick={() => handleOpenModal(project)}
                    className="cursor-pointer relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-neutral-900 border-b border-slate-900/10 dark:border-neutral-800 group"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 right-2.5 font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-950/90 text-neutral-300 border border-neutral-800">
                      {project.year}
                    </div>
                    <div className="absolute bottom-2 left-2 font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-950/90 text-neutral-400 border border-neutral-800">
                      {project.client}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-blue-700 dark:text-blue-400 font-semibold px-2 py-0.5 rounded bg-blue-500/10 dark:bg-blue-950/40 border border-blue-500/25 dark:border-blue-900/50">
                        {project.category}
                      </span>
                      <button
                        onClick={() => handleOpenModal(project)}
                        className="text-xs font-mono text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>

                    <h4 
                      onClick={() => handleOpenModal(project)}
                      className="cursor-pointer font-heading text-xl text-slate-900 dark:text-white tracking-wide hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2"
                    >
                      {project.shortTitle || project.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {(project.tags || []).slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-[10px] px-2 py-0.5 rounded-md glass-subtle text-slate-700 dark:text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {(project.tags || []).length > 3 && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-md glass-subtle text-slate-500 dark:text-neutral-400">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-4 pt-3 mt-2 border-t border-slate-900/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="text-xs font-mono text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-medium"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Studi Kasus</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {project.figmaUrl && (
                      <a
                        href={project.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] text-purple-700 dark:text-purple-300 glass-btn hover:border-purple-500/50 transition-colors"
                      >
                        <FigmaIcon className="w-3 h-3 text-purple-500 dark:text-purple-400" />
                        <span>Figma</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white glass-btn transition-colors"
                        title="Source Code"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] font-medium text-white glass-btn-primary"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
