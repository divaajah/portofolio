import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop({ scrollToSection }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => scrollToSection('hero')}
      className={`fixed bottom-6 right-6 z-40 p-3 rounded-full glass-btn text-slate-700 dark:text-neutral-200 hover:text-slate-900 dark:hover:text-white focus:outline-none transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
      aria-label="Kembali ke atas"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
