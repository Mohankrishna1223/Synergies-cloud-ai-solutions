import { useState } from 'react';
import PortalIcon from './Icons';

const SHOWCASE_FRAMES = [
  {
    img: '/slides/slide1.jpg',
    label: 'Cloud',
    caption: 'Cloud architecture and workflow design',
    alt: 'Two engineers reviewing a cloud architecture workflow diagram on a laptop',
  },
  {
    img: '/slides/slide2.jpg',
    label: 'Delivery',
    caption: 'Code and architecture reviews for enterprise systems',
    alt: 'Engineers discussing system architecture and source code at a workstation',
  },
  {
    img: '/slides/slide3.jpg',
    label: 'Talent',
    caption: 'Mentor guided engineering on live workflows',
    alt: 'Senior engineer mentoring a developer on code and architecture at a desk',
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
              AI for finance.
              <br />
              Built for talent.
            </h1>

            <p className="body-3 hero-sub">
              Synergy Cloud AI Solutions builds retrieval and automation workflows for banking,
              insurance, and capital markets while training engineering interns on live client
              delivery.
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
                Enterprise BFSI architecture
              </span>
              <span className="proof-pill">
                <span className="proof-dot" aria-hidden="true" />
                Structured mentor reviews
              </span>
              <span className="proof-pill">
                <span className="proof-dot" aria-hidden="true" />
                AWS cloud delivery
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
