import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PortalIcon from './Icons';
import { TextEffect, EASE_BASE } from './MotionPrimitives';

const FAQS = [
  {
    q: 'How are internship cohorts structured?',
    a: 'Cohorts follow five structured stages from application review and mentor led onboarding through live engineering delivery.',
  },
  {
    q: 'What kind of projects do interns work on?',
    a: 'Interns work on structured engineering deliverables across retrieval systems, Python FastAPI services, React interfaces, and cloud deployments under mentor review.',
  },
  {
    q: 'How can employers verify a Synergy certificate?',
    a: 'Open the Internships page from the top navigation menu and use the Certificate Validation section to check the live registry status.',
  },
  {
    q: 'Which BFSI workflows do your enterprise systems support?',
    a: 'Our modules cover loan document intake, transaction anomaly checks, claims routing, policy underwriting summaries, portfolio analytics, and circular compliance tracking.',
  },
  {
    q: 'What technology stack powers your deployments?',
    a: 'Frontends run on React with Vite, backend services run on Python FastAPI, and cloud infrastructure uses AWS services including DynamoDB and CloudFront.',
  },
  {
    q: 'How do I contact the hiring or enterprise team directly?',
    a: 'Use the Connect With Us section at the bottom of the page to compose an email to askhr@synergycloudai.com or call +91 9866856453.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section alt">
      <div className="container">
        <div className="section-head">
          <TextEffect as="h2" className="heading-2" stagger={0.05}>
            Frequently asked questions
          </TextEffect>
          <p className="body-3 section-sub reveal">
            Clear answers about internship eligibility, enterprise delivery, and credential checks.
          </p>
        </div>

        <div className="faq-list reveal">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className="faq-item" key={item.q}>
                <button
                  type="button"
                  className="faq-trigger title-3"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: EASE_BASE }}
                    style={{ display: 'grid', placeItems: 'center' }}
                  >
                    <PortalIcon name="chevron-down" size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_BASE }}
                      className="faq-answer body-6"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
