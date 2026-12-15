import Brand from './Brand';
import { useRef, useState } from 'react';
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

  const dialog = useRef(null);

  function showPolicy(policy) {
    setLegalModal(policy);
    dialog.current.showModal();
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>AI and cloud engineering for banking, financial services and insurance.</p>
          </div>
          <nav aria-label="Company" className="footer-column">
            <h2>Company</h2>
            <a href="#who-are-we">About us</a>
            <a href="#bfsi">BFSI solutions</a>
            <a href="#insights">Applied AI</a>
            <a href="#faq">FAQs</a>
          </nav>
          <nav aria-label="Students" className="footer-column">
            <h2>Students</h2>
            <a href="#programme">Student programme</a>
            <a href="https://learn.synergycloudai.com/student" target="_blank" rel="noopener noreferrer">
              Student portal <PortalIcon name="arrow-up-right" size={15} />
            </a>
            <a href="#internships">Open internships</a>
            <a href="#certificates">Verify certificate</a>
          </nav>
          <div className="footer-column">
            <h2>Contact</h2>
            <address>
              <a href="mailto:askhr@synergycloudai.com">askhr@synergycloudai.com</a>
              <a href="tel:+919866856453">+91 98668 56453</a>
              <span>Madhapur, Hyderabad, India</span>
            </address>
            <a href="#support">Support <PortalIcon name="arrow-right" size={15} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>&copy; {new Date().getFullYear()} Synergy Cloud AI Solutions</small>
          <div className="footer-policies">
            {Object.entries(LEGAL_COPY).map(([key, policy]) => (
              <button key={key} type="button" onClick={() => showPolicy(key)}>{policy.title}</button>
            ))}
          </div>
        </div>
      </div>

      <dialog ref={dialog} className="footer-dialog" aria-labelledby="legal-modal-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="modal-card">
          <div className="modal-head">
            <h2 id="legal-modal-title" className="heading-6">{LEGAL_COPY[legalModal]?.title}</h2>
            <button type="button" className="btn-icon" onClick={() => dialog.current.close()} aria-label="Close legal dialog">
              <PortalIcon name="close" size={18} />
            </button>
          </div>
          <p className="body-6 card-mute">{LEGAL_COPY[legalModal]?.body}</p>
        </div>
      </dialog>
    </footer>
  );
}
