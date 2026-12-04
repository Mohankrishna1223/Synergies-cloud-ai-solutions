import { useState } from 'react';
import PortalIcon from './Icons';
import { TextEffect } from './MotionPrimitives';

export default function SupportSection({ onBack }) {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [formError, setFormError] = useState('');

  const handleDraftMail = (e) => {
    e.preventDefault();
    const cleanSubject = subject.trim();
    const cleanBody = body.trim();
    if (!cleanSubject && !cleanBody) {
      setFormError('Enter a subject or message before drafting your email.');
      return;
    }
    setFormError('');
    const mailSubject = cleanSubject || 'Support inquiry for Synergy Cloud AI Solutions';
    const mailBody = cleanBody || 'Hello Synergy Cloud AI Solutions team,\n\nI would like assistance regarding';
    window.location.href = `mailto:askhr@synergycloudai.com?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  return (
    <section id="support" className="section">
      <div className="container">
        {onBack && (
          <div style={{ marginBottom: 'var(--space-300)' }}>
            <button type="button" className="btn button-sm" onClick={onBack}>
              Back to home
            </button>
          </div>
        )}

        <div className="section-head">
          <TextEffect as="h1" className="heading-2" inView={false} stagger={0.05}>
            Support
          </TextEffect>
          <p className="body-3 section-sub">
            Reach our engineering and cohort support desk for BFSI inquiries, internship questions,
            or certificate verification assistance.
          </p>
        </div>

        <div className="split-card connect-panel">
          <div className="split-info">
            <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
              <span className="tag caption-3">Support desk</span>
              <h2 className="heading-4" style={{ color: '#ffffff' }}>
                Registered corporate office
              </h2>
              <p className="body-6 card-mute">
                Direct inquiries about BFSI systems, cohort schedules, or verification support are
                answered through our Hyderabad office.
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
                <label className="form-label caption-3" htmlFor="support-subject">
                  Subject
                </label>
                <input
                  id="support-subject"
                  type="text"
                  className="form-input body-6"
                  placeholder="Internship support, cohort schedule, or BFSI inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label caption-3" htmlFor="support-body">
                  Message body
                </label>
                <textarea
                  id="support-body"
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
      </div>
    </section>
  );
}
