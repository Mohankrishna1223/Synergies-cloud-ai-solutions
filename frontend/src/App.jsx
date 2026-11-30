import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import './index.css';

import Header          from './components/Header';
import PageSkeleton    from './components/PageSkeleton';
import HeroSlider      from './components/HeroSlider';
import HeroSection     from './components/HeroSection';
import Stats           from './components/Stats';
import MarqueeQuotes   from './components/MarqueeQuotes';
import BFSISection     from './components/BFSISection';
import InternshipPortal from './components/InternshipPortal';
import CertificateValidation from './components/CertificateValidation';
import AppliedAI       from './components/AppliedAI';
import { AIEvolution } from './components/FlowCharts';
import Community       from './components/Community';
import Footer          from './components/Footer';
import ChatBot         from './components/ChatBot';

function useReveal(isLoading) {
  useEffect(() => {
    if (isLoading) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [isLoading]);
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );
  const [chatOpen, setChatOpen] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useReveal(initialLoading);

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 650);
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
    const y = rect ? rect.top + rect.height / 2 : 34;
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
            duration: 550,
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
    <div className="portal-ready">
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        onChat={() => setChatOpen(o => !o)}
      />

      {/* ── HERO SLIDER: first thing visible on load ── */}
      <HeroSlider />

      {/* ── HERO TEXT with animated SVG orb ── */}
      <HeroSection />

      {/* ── STATS COUNTER ── */}
      <Stats />

      {/* ── SCROLLING QUOTES ── */}
      <MarqueeQuotes />

      {/* ── BFSI SOLUTIONS ── */}
      <BFSISection />

      {/* ── INTERNSHIP PORTAL ── */}
      <InternshipPortal />

      {/* ── CERTIFICATE VALIDATION ── */}
      <CertificateValidation />

      {/* ── APPLIED AI ── */}
      <AppliedAI />

      {/* ── AI EVOLUTION TIMELINE ── */}
      <AIEvolution />

      {/* ── COMMUNITY ── */}
      <Community />

      {/* ── CONNECT BOX & FOOTER SECTION ── */}
      <Footer />

      {/* ── CHAT WIDGET ── */}
      <ChatBot open={chatOpen} onClose={() => setChatOpen(o => !o)} />
    </div>
  );
}
