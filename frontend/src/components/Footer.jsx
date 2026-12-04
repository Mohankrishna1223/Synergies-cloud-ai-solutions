import { useState } from 'react';
import PortalIcon from './Icons';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy policy',
    body: 'Synergy Cloud AI Solutions collects only the details you voluntarily submit through internship applications, certificate validation queries, or direct email inquiries. Submitted records are used solely for recruitment evaluation, credential verification, and business communication.',
  },
  terms: {
    title: 'Terms of use',
    body: 'This portal provides information on Synergy Cloud AI Solutions services, engineering internships, and credential verification. Program enrollment terms and cohort schedules are shared directly during applicant review. Verification results reflect active records stored in the Synergy registry.',
  },
};

export default function Footer() {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bottom caption-2" style={{ marginTop: 0, paddingTop: 0 }}>
          <div>
            <strong className="title-4" style={{ color: 'var(--ink)' }}>
              Synergy Cloud AI Solutions
            </strong>
            <div className="caption-5">
              2026 Synergy Cloud AI Solutions · CIN U62090TS2025PTC197078
            </div>
          </div>

          <div className="footer-links">
            <a className="footer-link-btn caption-2" href="#bfsi">BFSI</a>
            <a className="footer-link-btn caption-2" href="#insights">Applied AI</a>
            <a className="footer-link-btn caption-2" href="#who-are-we">Who are we</a>
            <a
              className="footer-link-btn caption-2"
              href="https://learn.synergycloudai.com/student"
              target="_blank"
              rel="noopener noreferrer"
            >
              Internship portal
            </a>
            <a className="footer-link-btn caption-2" href="#certificates">Verify certificate</a>
            <a className="footer-link-btn caption-2" href="#faq">FAQ</a>
            <a className="footer-link-btn caption-2" href="#support">Support</a>
            <button
              type="button"
              className="footer-link-btn caption-2"
              onClick={() => setLegalModal('privacy')}
            >
              Privacy policy
            </button>
            <button
              type="button"
              className="footer-link-btn caption-2"
              onClick={() => setLegalModal('terms')}
            >
              Terms of use
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLegalModal(null);
          }}
        >
          <div className="modal-card">
            <div className="modal-head">
              <h3 id="legal-modal-title" className="heading-6">
                {LEGAL_COPY[legalModal].title}
              </h3>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
              >
                <PortalIcon name="close" size={18} />
              </button>
            </div>
            <p className="body-6 card-mute">{LEGAL_COPY[legalModal].body}</p>
            <div>
              <button
                type="button"
                className="btn solid button-sm"
                onClick={() => setLegalModal(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
