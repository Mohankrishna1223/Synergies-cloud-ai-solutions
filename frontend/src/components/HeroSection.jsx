import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PortalIcon from './Icons';
import { TextEffect, TextLoop, EASE_BASE } from './MotionPrimitives';

const EYEBROW_LOOP = [
  'BFSI Engineering Portal',
  'Cloud and Retrieval Systems',
  'Structured Mentorship Tracks',
];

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
              <TextLoop items={EYEBROW_LOOP} />
            </span>

            <h1 className="heading-1" style={{ maxWidth: 680 }}>
              <TextEffect as="span" className="hero-heading" inView={false} stagger={0.06}>
                AI for finance.
              </TextEffect>
              <br />
              <TextEffect as="span" className="hero-heading" inView={false} delay={0.18} stagger={0.06}>
                Built for talent.
              </TextEffect>
            </h1>

            <TextEffect as="p" className="body-3 hero-sub" inView={false} delay={0.28} stagger={0.018}>
              Synergy Cloud AI Solutions builds retrieval and automation workflows for banking, insurance, and capital markets while training engineering interns on live client delivery.
            </TextEffect>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: EASE_BASE }}
            >
              <a href="#bfsi" className="btn solid button-md">
                Explore BFSI solutions
                <PortalIcon name="arrow-right" size={16} />
              </a>
              <a
                href="https://learn.synergycloudai.com/student"
                target="_blank"
                rel="noopener noreferrer"
                className="btn button-md"
              >
                Visit internship portal
                <PortalIcon name="arrow-up-right" size={16} />
              </a>
            </motion.div>

            <motion.div
              className="hero-proof caption-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55, ease: EASE_BASE }}
            >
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
            </motion.div>
          </div>

          <motion.div
            className="hero-visual-frame"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_BASE }}
          >
            <div className="hero-image-box">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.img}
                  src={current.img}
                  alt={current.alt}
                  loading="eager"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_BASE }}
                />
              </AnimatePresence>
            </div>
            <div className="hero-visual-bar">
              <AnimatePresence mode="wait">
                <motion.span
                  key={current.caption}
                  className="caption-2"
                  style={{ color: 'var(--mute)' }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE_BASE }}
                >
                  {current.caption}
                </motion.span>
              </AnimatePresence>
              <div className="hero-visual-tabs" role="tablist" aria-label="Portal highlights">
                {SHOWCASE_FRAMES.map((frame, idx) => {
                  const isActive = activeFrame === idx;
                  return (
                    <button
                      key={frame.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`visual-tab caption-3${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveFrame(idx)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-pill"
                          className="visual-tab-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span style={{ position: 'relative', zIndex: 1 }}>{frame.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
