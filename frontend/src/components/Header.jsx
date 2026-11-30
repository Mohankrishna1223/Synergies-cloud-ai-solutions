export default function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <a className="logo" href="#top">
        <svg width="42" height="32" viewBox="0 0 84 64" aria-hidden="true">
          <path d="M20 58h44a14 14 0 0 0 2-28 20 20 0 0 0-38-6A17 17 0 0 0 20 58z"
            fill="none" stroke="#00aeef" strokeWidth="6"/>
          <circle cx="30" cy="30" r="4" fill="#777"/>
          <circle cx="42" cy="27" r="4" fill="#777"/>
          <circle cx="54" cy="30" r="4" fill="#777"/>
          <rect x="26" y="36" width="8" height="22" fill="#00aeef"/>
          <rect x="38" y="33" width="8" height="25" fill="#00aeef"/>
          <rect x="50" y="36" width="8" height="22" fill="#00aeef"/>
        </svg>
        <span>Synergy Cloud<small>AI SOLUTIONS</small></span>
      </a>
      <nav className="nav">
        <a href="#bfsi">BFSI</a>
        <a href="#internships">Internships</a>
        <a href="#certificates">Verify Certificate</a>
        <a href="#evolution">AI Journey</a>
        <a href="#community">Community</a>
        <button
          type="button"
          className={`btn-icon theme-toggle${theme === 'dark' ? ' is-dark' : ''}`}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-pressed={theme === 'dark'}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <span className="theme-icon-wrap" aria-hidden="true">
            <svg className="theme-svg sun-svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg className="theme-svg moon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
            </svg>
          </span>
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Let's Connect
        </button>
      </nav>
    </header>
  );
}
