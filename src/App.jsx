import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Profile from './components/Profile';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth scroll handler with offset for fixed navbar
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: sectionId === 'hero' ? 0 : offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // ScrollSpy
  useEffect(() => {
    const sections = ['hero', 'profile', 'projects', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-neutral-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-blue-200 overflow-x-hidden">

      {/* Fixed Sticky Navbar */}
      <Navbar
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero scrollToSection={scrollToSection} />
        <Profile />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <Footer scrollToSection={scrollToSection} />

      {/* Back to top floating button */}
      <BackToTop scrollToSection={scrollToSection} />

    </div>
  );
}
