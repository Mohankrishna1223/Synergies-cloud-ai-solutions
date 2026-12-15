import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PortalIcon from './Icons';
import { API_BASE } from '../config';
import { TextEffect, EASE_BASE } from './MotionPrimitives';

export default function CertificateValidation({ onBack }) {
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const trimmedId = studentId.trim();
    const trimmedName = name.trim();

    if (!trimmedId || !trimmedName) {
      setError('Enter both your Student ID and full name to verify.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/certificates/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: trimmedId,
          name: trimmedName,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.detail ||
            'No matching certificate record was found for that Student ID and name.'
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Certificate validation service is currently unreachable.'
          : err.message || 'Unable to connect to the certificate validation service.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStudentId('');
    setName('');
    setResult(null);
    setError('');
  };

  return (
    <section id="certificates" className={onBack ? 'section' : 'section alt'}>
      <div className="container">
        {onBack && (
          <div style={{ marginBottom: 'var(--space-300)' }}>
            <button type="button" className="btn button-sm" onClick={onBack}>
              Back to home
            </button>
          </div>
        )}
        <div className="section-head">
          <TextEffect as="h2" className="heading-2" stagger={0.05}>
            Certificate validation
          </TextEffect>
          <p className="body-3 section-sub reveal">
            Verify internship and training credentials issued by Synergy Cloud AI Solutions.
          </p>
        </div>

        <div className="split-card reveal">
          <div className="split-info">
            <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
              <span className="tag caption-3">Credential verifier</span>
              <h3 className="heading-4">Instant authenticity check</h3>
              <p className="body-6 card-mute">
                Issued credentials are recorded in our cloud registry so employers, academic
                institutions, and students can confirm certificate validity directly.
              </p>
            </div>

            <div className="company-details">
              <div className="detail-item">
                <span className="detail-icon">
                  <PortalIcon name="shield-check" size={18} />
                </span>
                <div>
                  <strong className="detail-label caption-3">Protected registry</strong>
                  <p className="body-6">Direct lookup against our AWS cloud certificate database.</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <PortalIcon name="clipboard" size={18} />
                </span>
                <div>
                  <strong className="detail-label caption-3">Required details</strong>
                  <p className="body-6">
                    Enter your exact Student ID and full name as printed on the certificate.
                  </p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <PortalIcon name="activity" size={18} />
                </span>
                <div>
                  <strong className="detail-label caption-3">Live API verification</strong>
                  <p className="body-6">Connected to the FastAPI certificate verification service.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="split-form-box">
            <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="verify-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_BASE }}
                style={{ display: 'grid', gap: 'var(--space-200)' }}
              >
                <div style={{ display: 'grid', gap: 4 }}>
                  <h4 className="heading-6">Enter certificate details</h4>
                  <p className="body-6 card-mute">
                    Verify certificate validity and view the registered internship track.
                  </p>
                </div>

                <form className="form-stack" onSubmit={handleVerify} noValidate>
                  <div className="form-group">
                    <label className="form-label caption-3" htmlFor="verify-student-id-input">
                      Student ID
                    </label>
                    <input
                      id="verify-student-id-input"
                      type="text"
                      className="form-input body-6"
                      placeholder="Enter issued Student ID"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label caption-3" htmlFor="verify-student-name-input">
                      Student full name
                    </label>
                    <input
                      id="verify-student-name-input"
                      type="text"
                      className="form-input body-6"
                      placeholder="Enter full name on certificate"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="inline-alert is-error caption-2" role="alert">
                      <PortalIcon name="alert-triangle" size={16} />
                      <span>{error}</span>
                    </div>
                  )}

                  {loading && <span className="portal-loading" role="progressbar" aria-label="Verifying certificate" />}
                  <div>
                    <button type="submit" className="btn solid button-md" disabled={loading}>
                      {loading ? 'Verifying record' : 'Verify certificate'}
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="verify-result"
                className="form-stack"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_BASE }}
              >
                <div className="inline-alert is-success caption-1">
                  <PortalIcon name="check-circle" size={16} />
                  <span>{result.message}</span>
                </div>

                <div className="card" style={{ padding: 24, gap: 12 }}>
                  <div>
                    <span className="detail-label caption-3">Student name</span>
                    <strong className="title-2">{result.name}</strong>
                  </div>

                  <div>
                    <span className="detail-label caption-3">Student ID</span>
                    <span className="body-4">{result.student_id}</span>
                  </div>

                  <div>
                    <span className="detail-label caption-3">Internship role</span>
                    <strong className="body-1">{result.course_name}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <div>
                      <span className="detail-label caption-3">Status</span>
                      <span className="tag caption-3" style={{ color: 'var(--success)', borderColor: 'var(--success)' }}>
                        {result.status}
                      </span>
                    </div>

                    {result.certificate_id && (
                      <div>
                        <span className="detail-label caption-3">Certificate ID</span>
                        <span className="caption-2" style={{ color: 'var(--brand)' }}>
                          {result.certificate_id}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <button type="button" className="btn button-sm" onClick={handleReset}>
                    Verify another certificate
                  </button>
                </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
