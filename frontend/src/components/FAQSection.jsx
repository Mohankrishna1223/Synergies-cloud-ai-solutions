import { useState } from 'react';
import PortalIcon from './Icons';

const FAQS = [
  {
    q: 'Are there any fees to apply for an internship?',
    a: 'No. Every internship track at Synergy Cloud AI Solutions is free to apply for and free to complete.',
  },
  {
    q: 'What kind of projects do interns work on?',
    a: 'Interns work on structured engineering deliverables across retrieval systems, Python FastAPI services, React interfaces, and cloud deployments under mentor review.',
  },
  {
    q: 'How can employers verify a Synergy certificate?',
    a: 'Employers and institutions can enter the Student ID and full name in the Certificate Verification section on this page to check the live registry status.',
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
        <div className="section-head reveal">
          <h2 className="heading-2">Frequently asked questions</h2>
          <p className="body-3 section-sub">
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
                  <span
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <PortalIcon name="chevron-down" size={18} />
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer body-6">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
