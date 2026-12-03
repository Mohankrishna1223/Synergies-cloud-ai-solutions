import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import './index.css';

import Header                from './components/Header';
import PageSkeleton          from './components/PageSkeleton';
import HeroSection           from './components/HeroSection';
import Stats                 from './components/Stats';
import BFSISection           from './components/BFSISection';
import TaglineReveal         from './components/TaglineReveal';
import AppliedAI             from './components/AppliedAI';
import { AIEvolution }       from './components/FlowCharts';
import InternshipPortal      from './components/InternshipPortal';
import CertificateValidation from './components/CertificateValidation';
import Community             from './components/Community';
import FAQSection            from './components/FAQSection';
import Footer                from './components/Footer';
import ChatBot               from './components/ChatBot';

const SECTION_IDS = ['bfsi', 'insights', 'internships', 'certificates', 'community', 'faq'];

function useReveal(isLoading) {
  useEffect(() => {
    if (isLoading) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isLoading]);
}

function useActiveSection(isLoading) {
  const [active, setActive] = useState('bfsi');

  useEffect(() => {
    if (isLoading) return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isLoading]);

  return active;
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );
  const [chatOpen, setChatOpen] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useReveal(initialLoading);
  const activeSection = useActiveSection(initialLoading);

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 550);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = (e) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = e?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
    const y = rect ? rect.top + rect.height / 2 : 32;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.classList.add('theme-transition');

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      root.setAttribute('data-theme', nextTheme);
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      root.classList.remove('theme-transition');
    });
  };

  if (initialLoading) {
    return <PageSkeleton />;
  }

  return (
    <div>
      <a href="#main-content" className="skip-link button-sm">
        Skip to content
      </a>

      <Header theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <Stats />
        <BFSISection />
        <TaglineReveal />
        <AppliedAI />
        <AIEvolution />
        <InternshipPortal />
        <CertificateValidation />
        <Community />
        <FAQSection />
      </main>

      <Footer />

      <ChatBot open={chatOpen} onClose={() => setChatOpen((o) => !o)} />
    </div>
  );
}
