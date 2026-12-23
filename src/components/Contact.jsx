import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Send, 
  FileDown, 
  Check, 
  Copy, 
  ArrowUpRight
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from './BrandIcons';
import { personalData } from '../data/portfolio';
import Reveal from './Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Nama lengkap wajib diisi';
    if (!formData.email.trim()) {
      errors.email = 'Alamat email wajib diisi';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Format email tidak valid';
    }
    if (!formData.message.trim()) {
      errors.message = 'Pesan wajib diisi';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      formData.subject.trim() || `Pesan Portofolio dari ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Nama: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setValidationErrors({});
  };

  return (
    <section 
      id="contact" 
      className="py-20 relative bg-transparent border-t border-slate-900/[0.08] dark:border-white/[0.08]"
      aria-label="Kontak Diva Maulana Ilham"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <Reveal className="mb-10 space-y-1.5">
          <h2 className="font-heading text-4xl sm:text-5xl text-slate-900 dark:text-white tracking-tight uppercase">
            Kontak
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-sm max-w-xl">
            Terbuka untuk posisi Junior Software Engineer / Web Developer (Full-time &amp; Remote).
          </p>
        </Reveal>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 cols): Profile, Contact Links, Buttons */}
          <Reveal direction="up" delay={80} className="lg:col-span-5 p-6 rounded-2xl glass-panel space-y-5">
            
            {/* Identity */}
            <div className="flex items-center gap-3.5">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-slate-200 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700">
                <img
                  src={personalData.profilePhoto}
                  alt={personalData.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="font-heading text-xl text-slate-900 dark:text-white tracking-wide">
                  {personalData.name}
                </h3>
                <p className="font-mono text-xs text-blue-600 dark:text-blue-400 font-medium">
                  {personalData.role}
                </p>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-neutral-400 mt-0.5 font-mono">
                  <MapPin className="w-3 h-3 text-red-500" />
                  <span>{personalData.location}</span>
                </div>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-2 pt-2 border-t border-slate-900/[0.08] dark:border-white/[0.08] text-xs font-mono">
              
              {/* Email */}
              <div className="flex items-center justify-between p-2.5 rounded-lg glass-subtle">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-2 text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white truncate"
                >
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span className="truncate">{personalData.email}</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 rounded text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                  title="Salin email"
                >
                  {copiedEmail ? (
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Salin
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-lg glass-subtle text-slate-700 dark:text-neutral-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{personalData.phone} (WhatsApp)</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-lg glass-subtle text-slate-700 dark:text-neutral-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>LinkedIn Profile</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
              </a>

              {/* GitHub */}
              <a
                href={personalData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-lg glass-subtle text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <div className="flex items-center gap-2">
                  <GithubIcon className="w-4 h-4 text-slate-500 dark:text-neutral-400 shrink-0" />
                  <span>github.com/{personalData.githubUsername || 'divamaulana'}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
              </a>

            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={personalData.resumeUrl}
                download
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg font-mono text-xs font-semibold text-white glass-btn-primary text-center"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>

              <a
                href={`mailto:${personalData.email}?subject=Tawaran%20Kerja%20-%20Junior%20Software%20Engineer`}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg font-mono text-xs font-semibold text-slate-800 dark:text-white glass-btn text-center"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Kirim Email</span>
              </a>
            </div>

          </Reveal>

          {/* Right Column (7 cols): Clean Contact Form */}
          <Reveal direction="up" delay={160} className="lg:col-span-7 p-6 rounded-2xl glass-panel">
            
            <div className="mb-5 pb-3 border-b border-slate-900/[0.08] dark:border-white/[0.08]">
              <h3 className="font-heading text-xl text-slate-900 dark:text-white tracking-wide">
                KIRIM PESAN LANGSUNG
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-neutral-400">
                Pesan akan dibuka melalui aplikasi email Anda (tanpa backend).
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl glass-subtle border border-emerald-500/30 text-center space-y-3 panel-enter">
                <div className="w-10 h-10 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="font-heading text-xl text-slate-900 dark:text-white">PESAN TERKIRIM</h4>
                <p className="text-xs text-slate-600 dark:text-neutral-300 max-w-sm mx-auto leading-relaxed">
                  Terima kasih atas pesan Anda. Saya akan segera membaca dan merespons dalam kurun waktu 1x24 jam.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-3.5 py-1.5 rounded-md text-xs font-mono glass-btn text-slate-800 dark:text-white"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block font-mono text-[11px] text-slate-600 dark:text-neutral-400">
                      Nama / Perusahaan <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Budi Santoso"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-3 py-2.5 rounded-lg glass-input font-sans text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none ${
                        validationErrors.name ? 'border-red-500/80' : ''
                      }`}
                    />
                    {validationErrors.name && (
                      <p className="font-mono text-[10px] text-red-500 dark:text-red-400">{validationErrors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block font-mono text-[11px] text-slate-600 dark:text-neutral-400">
                      Alamat Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-3 py-2.5 rounded-lg glass-input font-sans text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none ${
                        validationErrors.email ? 'border-red-500/80' : ''
                      }`}
                    />
                    {validationErrors.email && (
                      <p className="font-mono text-[10px] text-red-500 dark:text-red-400">{validationErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block font-mono text-[11px] text-slate-600 dark:text-neutral-400">
                    Subjek / Posisi Lowongan
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Peluang Kerja Junior Software Engineer"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg glass-input font-sans text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-mono text-[11px] text-slate-600 dark:text-neutral-400">
                    Isi Pesan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tuliskan tawaran kerja atau pertanyaan Anda..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-3 py-2.5 rounded-lg glass-input font-sans text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none resize-none ${
                      validationErrors.message ? 'border-red-500/80' : ''
                    }`}
                  />
                  {validationErrors.message && (
                    <p className="font-mono text-[10px] text-red-500 dark:text-red-400">{validationErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg font-mono text-xs font-semibold text-white glass-btn-primary flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Pesan</span>
                </button>

              </form>
            )}

          </Reveal>

        </div>

      </div>
    </section>
  );
}
