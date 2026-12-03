import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { id: 'bfsi', label: 'BFSI' },
  { id: 'insights', label: 'Applied AI' },
  { id: 'internships', label: 'Internships' },
  { id: 'community', label: 'Community' },
  { id: 'faq', label: 'FAQ' },
];

export default function Header({ theme, toggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <div className="header-wrap">
        <header className="header">
          <a className="logo" href="#top" onClick={handleNavClick}>
            <svg width="36" height="28" viewBox="0 0 84 64" aria-hidden="true">
              <path
                d="M20 58h44a14 14 0 0 0 2-28 20 20 0 0 0-38-6A17 17 0 0 0 20 58z"
                fill="none"
                stroke="#00aeef"
                strokeWidth="6"
              />
              <circle cx="30" cy="30" r="4" fill="currentColor" opacity="0.55" />
              <circle cx="42" cy="27" r="4" fill="currentColor" opacity="0.55" />
              <circle cx="54" cy="30" r="4" fill="currentColor" opacity="0.55" />
              <rect x="26" y="36" width="8" height="22" fill="#00aeef" />
              <rect x="38" y="33" width="8" height="25" fill="#00aeef" />
              <rect x="50" y="36" width="8" height="22" fill="#00aeef" />
            </svg>
            <span className="logo-text">
              <span className="title-3">Synergy Cloud</span>
              <span className="caption-5 logo-sub">AI SOLUTIONS</span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link title-4${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`btn-icon theme-toggle${theme === 'dark' ? ' is-dark' : ''}`}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-pressed={theme === 'dark'}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span className="theme-icon-wrap" aria-hidden="true">
                <svg className="theme-svg sun-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
                <svg className="theme-svg moon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
                </svg>
              </span>
            </button>

            <a href="#connect" className="btn solid pill button-sm">
              Connect
            </a>

            <button
              type="button"
              className={`btn-icon menu-toggle${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </header>
      </div>

      <div className={`mobile-drawer${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item, idx) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={handleNavClick}
            className={`mobile-nav-link heading-5${activeSection === item.id ? ' is-active' : ''}`}
            style={{ '--delay': `${Math.min(idx * 60, 360)}ms` }}
            tabIndex={menuOpen ? 0 : -1}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#connect"
          onClick={handleNavClick}
          className="mobile-nav-link heading-5"
          style={{ '--delay': '300ms' }}
          tabIndex={menuOpen ? 0 : -1}
        >
          Connect with us
        </a>
      </div>
    </>
  );
}
