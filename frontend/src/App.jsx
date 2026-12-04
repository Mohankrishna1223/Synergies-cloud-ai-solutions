import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import './index.css';

import Header                from './components/Header';
import PageSkeleton          from './components/PageSkeleton';
import HeroSection           from './components/HeroSection';
import Stats                 from './components/Stats';
import BFSISection           from './components/BFSISection';
import TaglineReveal         from './components/TaglineReveal';
import AppliedAI             from './components/AppliedAI';
import { AIEvolution }       from './components/FlowCharts';
import CertificateValidation from './components/CertificateValidation';
import InternshipPortal      from './components/InternshipPortal';
import WhoAreWe              from './components/WhoAreWe';
import SupportSection        from './components/SupportSection';
import Community             from './components/Community';
import FAQSection            from './components/FAQSection';
import Footer                from './components/Footer';
import ChatBot               from './components/ChatBot';
import MobileDock            from './components/MobileDock';
import { EASE_BASE }         from './components/MotionPrimitives';

const SECTION_IDS = ['top', 'bfsi', 'insights', 'community', 'faq'];

function resolveRouteFromHash() {
  const hash = window.location.hash;
  if (hash === '#who-are-we') return 'who-are-we';
  if (hash === '#support' || hash === '#connect') return 'support';
  if (hash === '#certificates') return 'certificates';
  if (hash === '#internships') return 'internships';
  return 'home';
}

function useReveal(isLoading, view) {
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
  }, [isLoading, view]);
}

function useActiveSection(isLoading, view) {
  const [active, setActive] = useState('top');

  useEffect(() => {
    if (isLoading) return;
    if (view !== 'home') {
      setActive(view);
      return;
    }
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
  }, [isLoading, view]);

  return active;
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );
  const [chatOpen, setChatOpen] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [view, setView] = useState(() => resolveRouteFromHash());

  useReveal(initialLoading, view);
  const activeSection = useActiveSection(initialLoading, view);

  useEffect(() => {
    const onHashChange = () => {
      const nextView = resolveRouteFromHash();
      setView(nextView);
      if (nextView !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        const targetId = window.location.hash.replace('#', '');
        if (targetId) {
          requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
          });
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goHome = () => {
    if (view !== 'home') {
      window.location.hash = '#top';
    }
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    <MotionConfig reducedMotion="user">
      <div>
        <a href="#main-content" className="skip-link button-sm">
          Skip to content
        </a>

        <Header theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />

        <main id="main-content">
          <AnimatePresence mode="wait">
            {view === 'who-are-we' ? (
              <motion.div
                key="who-are-we-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_BASE }}
              >
                <WhoAreWe onBack={goHome} />
              </motion.div>
            ) : view === 'support' ? (
              <motion.div
                key="support-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_BASE }}
              >
                <SupportSection onBack={goHome} />
              </motion.div>
            ) : view === 'certificates' ? (
              <motion.div
                key="certificates-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_BASE }}
              >
                <CertificateValidation onBack={goHome} />
              </motion.div>
            ) : view === 'internships' ? (
              <motion.div
                key="internships-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_BASE }}
              >
                <InternshipPortal onBack={goHome} />
                <CertificateValidation />
              </motion.div>
            ) : (
              <motion.div
                key="home-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_BASE }}
              >
                <HeroSection />
                <Stats />
                <BFSISection />
                <TaglineReveal />
                <AppliedAI />
                <AIEvolution />
                <Community />
                <FAQSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />

        <MobileDock
          activeSection={activeSection}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <ChatBot open={chatOpen} onClose={() => setChatOpen((o) => !o)} />
      </div>
    </MotionConfig>
  );
}
