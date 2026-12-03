import { useState } from 'react';
import PortalIcon from './Icons';

const SHOWCASE_FRAMES = [
  {
    img: '/slides/slide1.jpg',
    label: 'Finance',
    caption: 'Automated banking and underwriting pipelines',
    alt: 'Enterprise engineers reviewing AI financial workflow architecture',
  },
  {
    img: '/slides/slide2.jpg',
    label: 'Banking',
    caption: 'Credit scoring and claims automation systems',
    alt: 'Financial services operations dashboard and cloud infrastructure',
  },
  {
    img: '/slides/slide3.jpg',
    label: 'Talent',
    caption: 'Structured engineering mentorship with zero fees',
    alt: 'Software engineering interns collaborating on client projects',
  },
];

export default function HeroSection() {
  const [activeFrame, setActiveFrame] = useState(0);
  const current = SHOWCASE_FRAMES[activeFrame];

  return (
    <section id="top" className="section hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow caption-3">
              BFSI Engineering and Internship Portal
            </span>

            <h1 className="heading-1 hero-heading">
              Applied AI systems for finance.
              <br />
              Real engineering for talent.
            </h1>

            <p className="body-3 hero-sub">
              Synergy Cloud AI Solutions builds retrieval and automation workflows for banking,
              insurance, and capital markets while training engineering interns on live client
              delivery with zero application fees.
            </p>

            <div className="hero-cta">
              <a href="#bfsi" className="btn solid button-md">
                Explore BFSI solutions
                <PortalIcon name="arrow-right" size={16} />
              </a>
              <a href="#internships" className="btn button-md">
                View open internships
              </a>
            </div>

            <div className="hero-proof caption-1">
              <span className="proof-pill">
                <span className="proof-dot" aria-hidden="true" />
                Zero application fee
              </span>
              <span className="proof-pill">
                <span className="proof-dot" aria-hidden="true" />
                Live credential verification
              </span>
              <span className="proof-pill">
                <span className="proof-dot" aria-hidden="true" />
                Mentor reviewed delivery
              </span>
            </div>
          </div>

          <div className="hero-visual-frame">
            <div className="hero-image-box">
              <img src={current.img} alt={current.alt} loading="eager" />
            </div>
            <div className="hero-visual-bar">
              <span className="caption-2" style={{ color: 'var(--mute)' }}>
                {current.caption}
              </span>
              <div className="hero-visual-tabs" role="tablist" aria-label="Portal highlights">
                {SHOWCASE_FRAMES.map((frame, idx) => (
                  <button
                    key={frame.label}
                    type="button"
                    role="tab"
                    aria-selected={activeFrame === idx}
                    className={`visual-tab caption-3${activeFrame === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveFrame(idx)}
                  >
                    {frame.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
