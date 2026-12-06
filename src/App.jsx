import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Home } from './sections/Home';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { Resume } from './sections/Resume';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const manualScrollLockRef = useRef(false);
  const lockTimeoutRef = useRef(null);

  const updateHash = useCallback((id, push = false) => {
    const targetHash = `#${id}`;
    if (window.location.hash !== targetHash) {
      if (push) {
        window.history.pushState(null, '', targetHash);
      } else {
        window.history.replaceState(null, '', targetHash);
      }
    }
  }, []);

  const navigateToSection = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (!target) return;

      manualScrollLockRef.current = true;
      if (lockTimeoutRef.current) {
        clearTimeout(lockTimeoutRef.current);
      }
      lockTimeoutRef.current = setTimeout(() => {
        manualScrollLockRef.current = false;
      }, 750);

      setActiveSection(id);
      updateHash(id, true);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [updateHash]
  );

  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && NAV_ITEMS.some((item) => item.id === initialHash)) {
      const target = document.getElementById(initialHash);
      if (target) {
        setActiveSection(initialHash);
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }, 40);
      }
    }

    const handleHashChange = () => {
      const id = window.location.hash.replace('#', '');
      if (id && NAV_ITEMS.some((item) => item.id === id)) {
        const target = document.getElementById(id);
        if (target) {
          setActiveSection(id);
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const detectActiveSection = () => {
      if (manualScrollLockRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveSection('resume');
        updateHash('resume', false);
        return;
      }

      const scrollOffset = 140;
      let currentId = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= scrollOffset) {
          currentId = item.id;
        }
      }

      setActiveSection(currentId);
      updateHash(currentId, false);
    };

    window.addEventListener('scroll', detectActiveSection, { passive: true });
    detectActiveSection();

    return () => {
      window.removeEventListener('scroll', detectActiveSection);
      if (lockTimeoutRef.current) {
        clearTimeout(lockTimeoutRef.current);
      }
    };
  }, [updateHash]);

  return (
    <div className="app-shell">
      <Navbar
        navItems={NAV_ITEMS}
        activeSection={activeSection}
        onNavigate={navigateToSection}
      />
      <main id="main-content">
        <Home onNavigate={navigateToSection} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
        <Resume />
      </main>
      <Footer navItems={NAV_ITEMS} onNavigate={navigateToSection} />
      <BackToTop />
    </div>
  );
}
