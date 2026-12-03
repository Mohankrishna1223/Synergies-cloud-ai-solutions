import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PortalIcon from './Icons';
import { API_BASE } from '../config';
import { TextEffect, EASE_BASE } from './MotionPrimitives';

const ICON_BY_TITLE = {
  'Loan Origination AI': 'bank',
  'Fraud Detection': 'shield-card',
  'Claims Automation': 'file-check',
  'Underwriting Assistant': 'trending-up',
  'Portfolio Insights': 'bar-chart',
  'Regulatory Monitor': 'shield-check',
};

const BFSI_DATA = [
  { c: 'Banking',         icon: 'bank',         t: 'Loan Origination AI',    d: 'Automates document intake, KYC checks, and credit scoring.' },
  { c: 'Banking',         icon: 'shield-card',  t: 'Fraud Detection',        d: 'Continuous anomaly detection across card and UPI transactions.' },
  { c: 'Insurance',       icon: 'file-check',   t: 'Claims Automation',      d: 'Extracts, validates, and routes claims with human review.' },
  { c: 'Insurance',       icon: 'trending-up',  t: 'Underwriting Assistant', d: 'Risk summaries from policy documents using retrieval grounding.' },
  { c: 'Capital Markets', icon: 'bar-chart',    t: 'Portfolio Insights',     d: 'Explainable analytics dashboards built for advisors.' },
  { c: 'Compliance',      icon: 'shield-check', t: 'Regulatory Monitor',     d: 'Tracks regulatory circulars and maps them to internal controls.' },
];

const CATEGORIES = ['All', ...new Set(BFSI_DATA.map((x) => x.c))];

export default function BFSISection() {
  const [active, setActive] = useState('All');
  const [items, setItems] = useState(BFSI_DATA);

  useEffect(() => {
    fetch(`${API_BASE}/api/bfsi`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setItems(data);
      })
      .catch(() => setItems(BFSI_DATA));
  }, []);

  const filtered = active === 'All' ? items : items.filter((x) => x && x.c === active);

  return (
    <section id="bfsi" className="section">
      <div className="container">
        <div className="section-head">
          <TextEffect as="h2" className="heading-2" stagger={0.05}>
            BFSI solutions
          </TextEffect>
          <p className="body-3 section-sub reveal">
            Operational AI systems built for banking, financial services, and insurance workflows.
          </p>
        </div>

        <div className="filters reveal">
          <div className="chip-group" role="group" aria-label="Filter BFSI solutions by domain">
            {CATEGORIES.map((cat) => {
              const isSelected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`chip button-sm${isSelected ? ' on' : ''}`}
                  onClick={() => setActive(cat)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="bfsi-filter-pill"
                      className="chip-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div className="grid-3" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((x, i) => (
              <motion.div
                className="card"
                key={x.t || i}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE_BASE }}
                whileHover={{ y: -4 }}
              >
                <div className="card-body">
                  <div className="ico">
                    <PortalIcon name={x.icon || ICON_BY_TITLE[x.t] || 'shield-check'} />
                  </div>
                  <h3 className="title-2">{x.t}</h3>
                  <p className="body-6 card-mute">{x.d}</p>
                </div>
                <div>
                  <span className="tag caption-3">{x.c}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
