import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import PortalIcon from './Icons';

const stages = [
  ['Learn', 'Study generative AI, agentic AI, retrieval-augmented generation (RAG) and cloud engineering.'],
  ['Build', 'Apply these skills to a financial workflow, such as finding answers in policy documents.'],
  ['Submit', 'Share your daily assignments and implementation work through the student portal.'],
  ['Review', 'Explain your technical choices. Our team is developing an AI assistant to help verify submissions.'],
  ['Internship consideration', 'We shortlist candidates based on project quality, consistent submissions and technical understanding.'],
];

function FinishFlag({ progress, reduced }) {
  const scale = useTransform(progress, [0, 0.12, 0.2], [0, 1.16, 1]);
  return (
    <motion.svg className="journey-flag" viewBox="-28 0 70 44" aria-hidden="true"
      style={{ scale: reduced ? 1 : scale, transformOrigin: '0 100%' }}>
      <path d="M-36 42H4V3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path className="flag-cloth" fill="currentColor" d="M4 5 Q12 1 21 5 T38 5 V24 Q30 28 21 24 T4 24 Z" />
      <path d="m11 13 4 4 7-8" stroke="var(--brand-ink)" strokeWidth="2.4"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </motion.svg>
  );
}

function Stage({ title, description, last }) {
  const step = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: step,
    offset: ['start 70%', 'end 70%'],
  });
  const fill = useTransform(scrollYProgress, [0, 0.02], ['var(--bg)', 'var(--brand)']);
  const pulse = useTransform(scrollYProgress, [0, 0.08, 0.25], [1, 1.4, 1]);
  const reveal = useTransform(scrollYProgress, [0, 1], ['inset(0 0 100%)', 'inset(0 0 0%)']);
  return (
    <li className="journey-step" ref={step}>
      {!last && (
        <svg className="journey-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 C0 32 100 68 100 100" />
          <motion.path d="M0 0 C0 32 100 68 100 100" stroke="var(--brand)"
            style={{ clipPath: reduced ? 'none' : reveal }} />
        </svg>
      )}
      {last && <FinishFlag progress={scrollYProgress} reduced={reduced} />}
      <motion.span className="journey-dot" aria-hidden="true"
        style={{ scale: reduced ? 1 : pulse, backgroundColor: reduced ? 'var(--brand)' : fill }} />
      <h3 className="title-2">{title}</h3>
      <p className="body-6 card-mute">{description}</p>
    </li>
  );
}

export default function Community() {
  return (
    <section id="community" className="section">
      <div className="container programme" id="programme">
        <div className="programme-intro">
          <h2 className="heading-2">Student programme</h2>
          <p className="body-3 section-sub">Build practical AI and cloud engineering skills through projects in banking, financial services and insurance.</p>
          <p className="title-2">Proposed course fee <strong>₹1,000</strong></p>
          <div className="hero-cta">
            <a className="btn solid button-md" href="#support">Enquire about courses</a>
            <a className="btn button-md" href="#internships">Open internships <PortalIcon name="arrow-right" size={16} /></a>
          </div>
        </div>
        <ol id="journey">
          {stages.map(([title, description], index) => (
            <Stage key={title} title={title} description={description} last={index === stages.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
