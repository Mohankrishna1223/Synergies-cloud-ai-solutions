export default function Brand({ onClick }) {
  return (
    <a className="logo" href="#top" onClick={onClick}>
      <svg width="36" height="28" viewBox="0 0 84 64" aria-hidden="true">
        <path
          d="M20 58h44a14 14 0 0 0 2-28 20 20 0 0 0-38-6A17 17 0 0 0 20 58z"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="6"
        />
        <circle cx="30" cy="30" r="4" fill="currentColor" opacity="0.55" />
        <circle cx="42" cy="27" r="4" fill="currentColor" opacity="0.55" />
        <circle cx="54" cy="30" r="4" fill="currentColor" opacity="0.55" />
        <rect x="26" y="36" width="8" height="22" fill="var(--brand)" />
        <rect x="38" y="33" width="8" height="25" fill="var(--brand)" />
        <rect x="50" y="36" width="8" height="22" fill="var(--brand)" />
      </svg>
      <span className="logo-text">
        <span className="title-3">Synergy Cloud</span>
        <span className="caption-5 logo-sub">AI SOLUTIONS</span>
      </span>
    </a>
  );
}
