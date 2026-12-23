import React, { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import {
  personalData,
  techStackCategories,
  educationList,
  experienceList,
} from '../data/portfolio';
import Reveal from './Reveal';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section 
      id="profile" 
      className="py-20 relative bg-transparent border-t border-slate-900/[0.08] dark:border-white/[0.08]"
      aria-label="Profil Diva Maulana Ilham"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <Reveal className="mb-10 space-y-1.5">
          <h2 className="font-heading text-4xl sm:text-5xl text-slate-900 dark:text-white tracking-tight uppercase">
            Profil
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-sm max-w-xl">
            Latar belakang pendidikan, pengalaman proyek, dan teknologi yang saya gunakan.
          </p>
        </Reveal>

        {/* Bio, Photo & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
          
          {/* Left Column (8 cols): Greeting, About Me, Stats */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Hello, I Am <span className="text-blue-600 dark:text-blue-400">{personalData.name}</span>
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-neutral-400">
                Fresh Graduate S1 Teknik Informatika &bull; Universitas Dian Nusantara (2026)
              </p>
            </div>

            {/* Exact About Me Paragraph */}
            <Reveal delay={80} className="p-6 rounded-2xl glass-panel">
              <h4 className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-3">
                Tentang Saya
              </h4>
              <p className="text-slate-700 dark:text-neutral-300 text-sm sm:text-base leading-relaxed">
                {personalData.aboutMe}
              </p>
            </Reveal>

            {/* 3 STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {personalData.stats.map((stat, idx) => (
                <Reveal
                  key={idx}
                  delay={120 + idx * 70}
                  className="p-4 rounded-2xl glass-card"
                >
                  <span className="block font-display text-3xl sm:text-4xl text-slate-900 dark:text-white mb-1">
                    {stat.value}
                  </span>
                  <h4 className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
                    {stat.label}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-1 leading-snug">
                    {stat.description}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Soft Skills & Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              
              {/* Soft Skills */}
              <div className="p-4 rounded-2xl glass-panel">
                <h4 className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-3">
                  Soft Skills
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {personalData.softSkills.map((skill, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass-subtle text-xs text-slate-700 dark:text-neutral-200"
                    >
                      <Check className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="p-4 rounded-2xl glass-panel">
                <h4 className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-3">
                  Bahasa
                </h4>
                <div className="space-y-2">
                  {personalData.languages.map((lang, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-700 dark:text-neutral-300">{lang.name}</span>
                        <span className="text-blue-600 dark:text-blue-400 font-medium">{lang.level}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-neutral-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${lang.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column (4 cols): Simple Glossy Profile Photo */}
          <Reveal direction="scale" delay={140} className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-xs rounded-2xl p-2 glass-photo overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <div className="aspect-[3/4] rounded-xl bg-slate-200/70 dark:bg-neutral-900/60 overflow-hidden">
                <img
                  src={personalData.profilePhoto}
                  alt={personalData.name}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

        </div>

        {/* TABS CONTROLLER */}
        <div>
          <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-900/[0.08] dark:border-white/[0.08]">
            <button
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all ${
                activeTab === 'skills'
                  ? 'glass-btn-primary text-white font-semibold'
                  : 'glass-btn text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Tech Stack Lengkap
            </button>

            <button
              onClick={() => setActiveTab('experience')}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all ${
                activeTab === 'experience'
                  ? 'glass-btn-primary text-white font-semibold'
                  : 'glass-btn text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Pengalaman Proyek Klien
            </button>

            <button
              onClick={() => setActiveTab('education')}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all ${
                activeTab === 'education'
                  ? 'glass-btn-primary text-white font-semibold'
                  : 'glass-btn text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Pendidikan Formal
            </button>

            <button
              onClick={() => setActiveTab('certifications')}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all ${
                activeTab === 'certifications'
                  ? 'glass-btn-primary text-white font-semibold'
                  : 'glass-btn text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Sertifikasi
            </button>
          </div>

          {/* TAB 1: TECH STACK */}
          {activeTab === 'skills' && (
            <div key="skills" className="pt-6 panel-enter">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {techStackCategories.map((group, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl glass-card flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="font-heading text-xl text-slate-900 dark:text-white tracking-wide mb-1">
                        {group.category}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-neutral-400 mb-3 min-h-[2rem]">
                        {group.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
                      {group.skills.map((skill, sIdx) => {
                        const isProficient = skill.level === 'Proficient';
                        return (
                          <div
                            key={sIdx}
                            className="flex items-center justify-between p-2 rounded-lg glass-subtle text-xs"
                          >
                            <span className="font-mono text-slate-800 dark:text-neutral-200">
                              {skill.name}
                            </span>
                            <span
                              className={`font-mono text-[10px] px-2 py-0.5 rounded font-medium ${
                                isProficient
                                  ? 'bg-blue-500/15 dark:bg-blue-600/20 text-blue-700 dark:text-blue-400 border border-blue-500/30'
                                  : 'bg-slate-200/80 dark:bg-neutral-800 text-slate-600 dark:text-neutral-400'
                              }`}
                            >
                              {skill.level}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: EXPERIENCE TIMELINE */}
          {activeTab === 'experience' && (
            <div key="experience" className="pt-6 space-y-6 panel-enter">
              <div className="relative pl-6 border-l border-slate-300 dark:border-neutral-800 space-y-8">
                {experienceList.map((exp, idx) => (
                  <div key={idx} className="relative">
                    
                    {/* Node Dot */}
                    <div 
                      className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 ${
                        idx === 0 
                          ? 'bg-blue-500 border-white' 
                          : 'bg-slate-300 dark:bg-neutral-800 border-slate-400 dark:border-neutral-600'
                      }`} 
                    />

                    <div className="p-5 rounded-2xl glass-card space-y-3">
                      
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="font-heading text-2xl text-slate-900 dark:text-white tracking-wide">
                            {exp.title}
                          </h4>
                          <p className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">
                            {exp.client} &bull; {exp.role}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-neutral-400">
                          {exp.badge && (
                            <span className="px-2 py-0.5 rounded bg-red-500/10 dark:bg-red-950/60 text-red-600 dark:text-red-400 border border-red-500/30 text-[10px]">
                              {exp.badge}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400 dark:text-neutral-500" />
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-neutral-300">
                        {exp.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="text-blue-500 select-none">▸</span>
                            <span className="leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
                        {exp.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="font-mono text-[10px] px-2 py-0.5 rounded-md glass-subtle text-slate-700 dark:text-neutral-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EDUCATION */}
          {activeTab === 'education' && (
            <div key="education" className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 panel-enter">
              {educationList.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl glass-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2 text-xs font-mono">
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">{edu.period}</span>
                      <span className="text-emerald-600 dark:text-emerald-400">{edu.status}</span>
                    </div>

                    <h4 className="font-heading text-2xl text-slate-900 dark:text-white tracking-wide">
                      {edu.institution}
                    </h4>
                    <p className="text-xs font-mono text-slate-700 dark:text-neutral-300 font-semibold mb-2">
                      {edu.degree}
                    </p>

                    {edu.ipk && (
                      <div className="inline-block mb-3 px-2.5 py-0.5 rounded-md glass-subtle text-xs font-mono text-slate-800 dark:text-neutral-100">
                        IPK: <strong>{edu.ipk}</strong>
                      </div>
                    )}

                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed mb-4">
                      {edu.description}
                    </p>
                  </div>

                  {edu.highlights && (
                    <div className="pt-3 border-t border-slate-900/[0.08] dark:border-neutral-900 space-y-1">
                      {edu.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-neutral-400 font-mono">
                          <span className="w-1 h-1 rounded-full bg-red-500"></span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: CERTIFICATIONS */}
          {activeTab === 'certifications' && (
            <div key="certifications" className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 panel-enter">
              {(personalData.certifications || []).map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl glass-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-neutral-500 mb-2">
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">{cert.badge}</span>
                      <span>{cert.year}</span>
                    </div>
                    <h4 className="font-heading text-lg text-slate-900 dark:text-white leading-snug">
                      {cert.name}
                    </h4>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-900/[0.08] dark:border-neutral-900 text-xs font-mono text-slate-600 dark:text-neutral-400">
                    {cert.issuer}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
