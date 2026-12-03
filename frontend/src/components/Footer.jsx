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
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [formError, setFormError] = useState('');
  const [legalModal, setLegalModal] = useState(null);

  const handleDraftMail = (e) => {
    e.preventDefault();
    const cleanSubject = subject.trim();
    const cleanBody = body.trim();
    if (!cleanSubject && !cleanBody) {
      setFormError('Enter a subject or message before drafting your email.');
      return;
    }
    setFormError('');
    const mailSubject = cleanSubject || 'Inquiry for Synergy Cloud AI Solutions';
    const mailBody = cleanBody || 'Hello Synergy Cloud AI Solutions team,\n\nI would like to connect regarding';
    window.location.href = `mailto:askhr@synergycloudai.com?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  return (
    <footer id="connect" className="site-footer">
      <div className="container">
        <div className="split-card connect-panel reveal">
          <div className="split-info">
            <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
              <span className="tag caption-3">Connect with us</span>
              <h2 className="heading-4" style={{ color: '#ffffff' }}>
                Registered corporate office
              </h2>
              <p className="body-6 card-mute">
                Questions about BFSI systems, enterprise delivery, or open engineering internships
                can be sent directly to our team.
              </p>
            </div>

            <div className="company-details">
              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">
                  <PortalIcon name="map-pin" size={18} />
                </span>
                <div>
                  <strong className="detail-label caption-3">Registered office</strong>
                  <p className="body-6">
                    202, Plot no 526, Sarah Enclave, Gayatri Nagar, Madhapur, Hyderabad 500018
                  </p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">
                  <PortalIcon name="phone" size={18} />
                </span>
                <div>
                  <strong className="detail-label caption-3">Phone</strong>
                  <p className="body-6">
                    <a className="detail-link" href="tel:+919866856453">
                      +91 9866856453
                    </a>
                  </p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">
                  <PortalIcon name="mail" size={18} />
                </span>
                <div>
                  <strong className="detail-label caption-3">Email</strong>
                  <p className="body-6">
                    <a className="detail-link" href="mailto:askhr@synergycloudai.com">
                      askhr@synergycloudai.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="split-form-box">
            <div style={{ display: 'grid', gap: 4 }}>
              <h3 className="heading-6">Draft an email</h3>
              <p className="body-6 card-mute">
                Compose your message below to open an email draft addressed to askhr@synergycloudai.com.
              </p>
            </div>

            <form onSubmit={handleDraftMail} className="form-stack" noValidate>
              <div className="form-group">
                <label className="form-label caption-3" htmlFor="mail-subject">
                  Subject
                </label>
                <input
                  id="mail-subject"
                  type="text"
                  className="form-input body-6"
                  placeholder="Application for AI internship or project inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label caption-3" htmlFor="mail-body">
                  Message body
                </label>
                <textarea
                  id="mail-body"
                  rows={4}
                  className="form-input body-6"
                  placeholder="Write your message here"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                />
              </div>

              {formError && (
                <div className="inline-alert is-error caption-2" role="alert">
                  <PortalIcon name="alert-triangle" size={16} />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <button type="submit" className="btn solid button-md">
                  <PortalIcon name="mail" size={16} />
                  Draft email
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="footer-bottom caption-2">
          <div>
            <strong className="title-4" style={{ color: 'var(--ink)' }}>
              Synergy Cloud AI Solutions
            </strong>
            <div className="caption-5">
              2026 Synergy Cloud AI Solutions. All rights reserved.
            </div>
          </div>

          <div className="footer-links">
            <a className="footer-link-btn caption-2" href="#bfsi">BFSI</a>
            <a className="footer-link-btn caption-2" href="#insights">Applied AI</a>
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
