import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig, motion, useScroll } from 'motion/react';
import './index.css';
import './finance.css';

import Header                from './components/Header';
import HeroSection           from './components/HeroSection';
import BFSISection           from './components/BFSISection';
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

function useReveal(view) {
  useEffect(() => {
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
  }, [view]);
}

function useActiveSection(view) {
  const [active, setActive] = useState('top');

  useEffect(() => {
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
  }, [view]);

  return active;
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [chatOpen, setChatOpen] = useState(false);
  const [view, setView] = useState(() => resolveRouteFromHash());

  useReveal(view);
  const activeSection = useActiveSection(view);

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
            document.getElementById(targetId)?.scrollIntoView();
          });
        }
      }
    };
    onHashChange();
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

  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <a href="#main-content" className="skip-link button-sm">
          Skip to content
        </a>

        <motion.div aria-hidden="true" className="page-progress" style={{ scaleX: scrollYProgress }} />
        <Header theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />

        <main id="main-content">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_BASE }}
          >
            {view === 'who-are-we' && <WhoAreWe onBack={goHome} />}
            {view === 'support' && <SupportSection onBack={goHome} />}
            {view === 'certificates' && <CertificateValidation onBack={goHome} />}
            {view === 'internships' && (
              <>
                <InternshipPortal onBack={goHome} />
                <CertificateValidation />
              </>
            )}
            {view === 'home' && (
              <>
                <HeroSection />
                <BFSISection />
                <AppliedAI />
                <Community />
                <AIEvolution />
                <FAQSection />
              </>
            )}
          </motion.div>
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
