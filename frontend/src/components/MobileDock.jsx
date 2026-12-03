import { motion } from 'motion/react';
import PortalIcon from './Icons';
import { EASE_BASE } from './MotionPrimitives';

const DOCK_ITEMS = [
  { id: 'top', label: 'Home', icon: 'home' },
  { id: 'bfsi', label: 'BFSI', icon: 'bank' },
  { id: 'insights', label: 'AI', icon: 'cpu' },
  { id: 'internships', label: 'Interns', icon: 'award' },
  { id: 'connect', label: 'Connect', icon: 'mail' },
];

export default function MobileDock({ activeSection, theme, toggleTheme }) {
  return (
    <motion.nav
      className="mobile-dock"
      aria-label="Mobile navigation dock"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_BASE }}
    >
      {DOCK_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <motion.a
            key={item.id}
            href={`#${item.id}`}
            className={`dock-item${isActive ? ' is-active' : ''}`}
            aria-current={isActive ? 'location' : undefined}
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
