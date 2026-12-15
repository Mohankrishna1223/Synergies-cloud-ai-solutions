import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PortalIcon from './Icons';
import { EASE_BASE } from './MotionPrimitives';

const STUDENT_PORTAL_URL = 'https://learn.synergycloudai.com/student';

const DOCK_ITEMS = [
  { id: 'top', label: 'Home', ariaLabel: 'Home', icon: 'home' },
  { id: 'bfsi', label: 'BFSI', ariaLabel: 'BFSI solutions', icon: 'bank' },
  { id: 'who-are-we', label: 'About', ariaLabel: 'Who are we', icon: 'users' },
  { id: 'internships', label: 'Interns', ariaLabel: 'Internships menu', icon: 'award', hasMenu: true },
  { id: 'support', label: 'Support', ariaLabel: 'Support', icon: 'help-circle' },
];

export default function MobileDock({ activeSection, theme, toggleTheme }) {
  const [internOpen, setInternOpen] = useState(false);
  const dockRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setInternOpen(false);
    };
    const onPointerDown = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setInternOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <motion.nav
      ref={dockRef}
      className="mobile-dock"
      aria-label="Mobile navigation dock"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_BASE }}
    >
      <AnimatePresence>
        {internOpen && (
          <motion.div
            className="dock-popover"
            role="menu"
            aria-label="Internships options"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE_BASE }}
          >
            <a
              role="menuitem"
              href={STUDENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-dropdown-item"
              onClick={() => setInternOpen(false)}
            >
              <span className="nav-dropdown-icon">
                <PortalIcon name="arrow-up-right" size={16} />
              </span>
              <span>
                <span className="title-4" style={{ display: 'block' }}>
                  Student portal
                </span>
                <span className="caption-5 card-mute">Assignments and course access</span>
              </span>
            </a>

            <a role="menuitem" href="#internships" className="nav-dropdown-item" onClick={() => setInternOpen(false)}>
              <PortalIcon name="award" size={16} /> Open internships
            </a>
            <a
              role="menuitem"
              href="#certificates"
              className="nav-dropdown-item"
              onClick={() => setInternOpen(false)}
            >
              <span className="nav-dropdown-icon">
                <PortalIcon name="shield-check" size={16} />
              </span>
              <span>
                <span className="title-4" style={{ display: 'block' }}>
                  Verify certificate
                </span>
                <span className="caption-5 card-mute">Check issued credentials</span>
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {DOCK_ITEMS.map((item) => {
        const isActive =
          activeSection === item.id ||
          (item.id === 'internships' && activeSection === 'certificates');

        if (item.hasMenu) {
          return (
            <motion.button
              key={item.id}
              type="button"
              className={`dock-item${isActive || internOpen ? ' is-active' : ''}`}
              aria-label={item.ariaLabel}
              aria-expanded={internOpen}
              aria-haspopup="menu"
              onClick={() => setInternOpen((o) => !o)}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2, ease: EASE_BASE }}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  className="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="dock-icon">
                <PortalIcon name={item.icon} size={18} />
              </span>
              <span className="dock-label caption-5">{item.label}</span>
            </motion.button>
          );
        }

        return (
          <motion.a
            key={item.id}
            href={`#${item.id}`}
            className={`dock-item${isActive ? ' is-active' : ''}`}
            aria-label={item.ariaLabel}
            aria-current={isActive ? 'location' : undefined}
            onClick={() => setInternOpen(false)}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2, ease: EASE_BASE }}
          >
            {isActive && (
              <motion.span
                layoutId="dock-active-pill"
                className="dock-active-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="dock-icon">
              <PortalIcon name={item.icon} size={18} />
            </span>
            <span className="dock-label caption-5">{item.label}</span>
          </motion.a>
        );
      })}

      <motion.button
        type="button"
        className={`dock-item dock-theme-btn${theme === 'dark' ? ' is-dark' : ''}`}
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        aria-pressed={theme === 'dark'}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.2, ease: EASE_BASE }}
      >
        <span className="dock-icon">
          <span className="theme-icon-wrap" aria-hidden="true">
            <svg className="theme-svg sun-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg className="theme-svg moon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
            </svg>
          </span>
        </span>
        <span className="dock-label caption-5">Theme</span>
      </motion.button>
    </motion.nav>
  );
}
