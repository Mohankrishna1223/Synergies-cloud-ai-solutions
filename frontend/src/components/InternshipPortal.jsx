import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PortalIcon from './Icons';
import { API_BASE } from '../config';
import { TextEffect, EASE_BASE } from './MotionPrimitives';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InternshipPortal({ onBack }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [domain, setDomain] = useState('All');
  const [mode, setMode] = useState('All');
  const [query, setQuery] = useState('');

  const [selectedRole, setSelectedRole] = useState(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [applyStatus, setApplyStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const loadJobs = useCallback(() => {
    setLoading(true);
    setFetchError('');
    fetch(`${API_BASE}/api/jobs`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        setJobs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setJobs([]);
        setFetchError('Could not load open internships from the backend service.');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const openApplyModal = (roleTitle) => {
    setSelectedRole(roleTitle);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantNote('');
    setApplyStatus({ type: '', text: '' });
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    const name = applicantName.trim();
    const email = applicantEmail.trim();
    const note = applicantNote.trim();

    if (!name) {
      setApplyStatus({ type: 'error', text: 'Enter your full name to submit.' });
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setApplyStatus({ type: 'error', text: 'Enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setApplyStatus({ type: '', text: '' });
    try {
      const res = await fetch(`${API_BASE}/api/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          name,
          email,
          note,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || `Submission failed with status ${res.status}.`);
      }
      setApplyStatus({
        type: 'success',
        text: `Application submitted for ${selectedRole}. Confirmation sent for ${name}.`,
      });
    } catch {
      setApplyStatus({
        type: 'error',
        text: 'Backend service is offline. Use Draft email below to send your application directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const domains = ['All', ...new Set(jobs.map((x) => (x.domain || x.d || '').trim()).filter(Boolean))];
  const modes = [
    'All',
    ...new Set(
      jobs
        .map((x) => {
          const raw = (x.location || x.mode || x.m || '').trim();
          return raw ? raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase() : '';
        })
        .filter(Boolean)
    ),
  ];

  const filtered = jobs.filter((x) => {
    const itemDomain = (x.domain || x.d || '').trim().toLowerCase();
    const itemMode = (x.location || x.mode || x.m || '').trim().toLowerCase();
    const title = (x.title || x.t || '').trim().toLowerCase();
    const internId = (x.intern_id || '').trim().toLowerCase();
    const expLevel = (x.experience_level || '').trim().toLowerCase();
    const empType = (x.employment_type || '').trim().toLowerCase();

    let skillsStr = '';
    if (Array.isArray(x.skills)) skillsStr = x.skills.join(' ');
    else if (Array.isArray(x.s)) skillsStr = x.s.join(' ');
    else if (typeof x.skills === 'string') skillsStr = x.skills;

    const matchesDomain = domain === 'All' || itemDomain === domain.toLowerCase();
    const matchesMode = mode === 'All' || itemMode === mode.toLowerCase();
    const qLower = query.toLowerCase().trim();
    const matchesQuery =
      !qLower ||
      title.includes(qLower) ||
      internId.includes(qLower) ||
      itemMode.includes(qLower) ||
      expLevel.includes(qLower) ||
      empType.includes(qLower) ||
      skillsStr.toLowerCase().includes(qLower);

    return matchesDomain && matchesMode && matchesQuery;
  });

  return (
    <section id="internships" className="section">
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
            Internship portal
          </TextEffect>
          <p className="body-3 section-sub">
            Search and filter open engineering roles across locations, experience levels, and tracks.
          </p>
        </div>

        <div className="filters">
          <input
            id="q"
            className="search-input body-6"
            placeholder="Search roles, skills, or intern ID"
            aria-label="Search internships"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {domains.length > 1 && (
            <div className="chip-group" role="group" aria-label="Filter by domain">
              {domains.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`chip button-sm${domain === d ? ' on' : ''}`}
                  onClick={() => setDomain(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
          {modes.length > 1 && (
            <div className="chip-group" role="group" aria-label="Filter by work mode">
              {modes.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`chip button-sm${mode === m ? ' on' : ''}`}
                  onClick={() => setMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading && <span className="portal-loading" role="progressbar" aria-label="Loading internships" />}
        <div className="grid-auto" aria-busy={loading}>
          {loading ? (
            [0, 1, 2].map((idx) => (
              <div className="card job-card" key={idx} aria-hidden="true">
                <div className="sk-box" style={{ width: '100%', aspectRatio: '16 / 9' }} />
                <div className="card-body">
                  <div className="sk-box" style={{ width: '75%', height: 20 }} />
                  <div className="sk-box" style={{ width: '55%', height: 16 }} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div className="sk-box sk-pill" style={{ width: 64, height: 24 }} />
                    <div className="sk-box sk-pill" style={{ width: 80, height: 24 }} />
                  </div>
                </div>
                <div className="job-footer">
                  <div className="sk-box sk-pill" style={{ width: 96, height: 24 }} />
                  <div className="sk-box" style={{ width: 80, height: 32 }} />
                </div>
              </div>
            ))
          ) : fetchError ? (
            <div className="state-panel" role="alert">
              <div className="ico">
                <PortalIcon name="alert-triangle" />
              </div>
              <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
                <h3 className="title-2">Unable to load internships</h3>
                <p className="body-6 card-mute">{fetchError}</p>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
                <button type="button" className="btn solid button-sm" onClick={loadJobs}>
                  Retry loading
                </button>
                <a href="#connect" className="btn button-sm">
                  Contact hiring team
                </a>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="state-panel">
              <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
                <h3 className="title-2">No internships found</h3>
                <p className="body-6 card-mute">
                  No open roles match your current search or filter selection.
                </p>
              </div>
              {(query || domain !== 'All' || mode !== 'All') && (
                <button
                  type="button"
                  className="btn button-sm"
                  onClick={() => {
                    setQuery('');
                    setDomain('All');
                    setMode('All');
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            filtered.map((x, i) => {
              const title = (x.title || x.t || 'Internship role').trim();
              const rawLoc = (x.location || x.mode || x.m || '').trim();
              const location = rawLoc ? rawLoc.charAt(0).toUpperCase() + rawLoc.slice(1).toLowerCase() : '';
              const expLevel = (x.experience_level || '').trim();
              const empType = (x.employment_type || '').trim();
              const duration = (x.duration || x.w || '').trim();
              const internId = (x.intern_id || '').trim();
              const imageSrc = typeof x.image === 'string' ? x.image.trim() : '';

              let skillsList = [];
              if (Array.isArray(x.skills)) skillsList = x.skills;
              else if (Array.isArray(x.s)) skillsList = x.s;
              else if (typeof x.skills === 'string' && x.skills) {
                skillsList = x.skills.split(',').map((s) => s.trim());
              }

              const tags = skillsList.length > 0 ? skillsList : [expLevel, empType].filter(Boolean);
              const metaParts = [location, empType, expLevel, duration].filter(Boolean);

              return (
                <div className="card job-card" key={internId || i}>
                  <div className="job-img-box">
                    {imageSrc ? (
                      <img className="job-img" src={imageSrc} alt={title} />
                    ) : (
                      <div
                        className="caption-2"
                        style={{ display: 'grid', placeItems: 'center', height: '100%', color: 'var(--mute)' }}
                      >
                        Role preview unavailable
                      </div>
                    )}
                    {internId && (
                      <span className="job-id-badge caption-3">{internId}</span>
                    )}
                  </div>

                  <div className="card-body">
                    <h3 className="title-2">{title}</h3>
                    {metaParts.length > 0 && (
                      <p className="body-6 card-mute">{metaParts.join(' · ')}</p>
                    )}
                    <div className="tags-row">
                      {tags.map((tag, tagIdx) => (
                        <span className="tag caption-4" key={`${tag}-${tagIdx}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="job-footer">
                    <span className="tag caption-3">Cohort program</span>
                    <button
                      type="button"
                      className="btn solid button-sm"
                      onClick={() => openApplyModal(title)}
                    >
                      Apply now
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedRole && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_BASE }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedRole(null);
            }}
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE_BASE }}
            >
            <div className="modal-head">
              <div>
                <h3 id="apply-modal-title" className="heading-6">
                  Apply for {selectedRole}
                </h3>
                <p className="caption-2 card-mute">Submit your profile for review</p>
              </div>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setSelectedRole(null)}
                aria-label="Close application dialog"
              >
                <PortalIcon name="close" size={18} />
              </button>
            </div>

            <form className="form-stack" onSubmit={handleApplySubmit} noValidate>
              <div className="form-group">
                <label className="form-label caption-3" htmlFor="apply-name">
                  Full name
                </label>
                <input
                  id="apply-name"
                  type="text"
                  className="form-input body-6"
                  placeholder="Enter your full name"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label caption-3" htmlFor="apply-email">
                  Email address
                </label>
                <input
                  id="apply-email"
                  type="email"
                  className="form-input body-6"
                  placeholder="name@example.com"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label caption-3" htmlFor="apply-note">
                  Portfolio or note
                </label>
                <textarea
                  id="apply-note"
                  rows={3}
                  className="form-input body-6"
                  placeholder="Share GitHub profile, relevant coursework, or availability"
                  value={applicantNote}
                  onChange={(e) => setApplicantNote(e.target.value)}
                />
              </div>

              {applyStatus.text && (
                <div
                  className={`inline-alert caption-2 ${applyStatus.type === 'error' ? 'is-error' : 'is-success'}`}
                  role="alert"
                >
                  <PortalIcon
                    name={applyStatus.type === 'error' ? 'alert-triangle' : 'check-circle'}
                    size={16}
                  />
                  <span>{applyStatus.text}</span>
                </div>
              )}

              {submitting && <span className="portal-loading" role="progressbar" aria-label="Submitting application" />}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button type="submit" className="btn solid button-md" disabled={submitting}>
                  {submitting ? 'Submitting application' : 'Submit application'}
                </button>
                <a
                  href={`mailto:askhr@synergycloudai.com?subject=${encodeURIComponent(
                    `Internship Application: ${selectedRole}`
                  )}&body=${encodeURIComponent(
                    `Name: ${applicantName}\nEmail: ${applicantEmail}\nNote: ${applicantNote}`
                  )}`}
                  className="btn button-md"
                >
                  Draft email
                </a>
              </div>
            </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
