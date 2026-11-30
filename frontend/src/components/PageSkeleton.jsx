export default function PageSkeleton() {
  return (
    <div className="page-skeleton" aria-busy="true" aria-label="Loading Synergy Cloud AI Solutions">
      {/* Header skeleton */}
      <div className="sk-header">
        <div className="sk-brand">
          <div className="sk-box sk-circle" style={{ width: 40, height: 40 }} />
          <div style={{ display: 'grid', gap: 6 }}>
            <div className="sk-box sk-line" style={{ width: 120, height: 14 }} />
            <div className="sk-box sk-line" style={{ width: 84, height: 9 }} />
          </div>
        </div>
        <div className="sk-nav">
          <div className="sk-box sk-pill" style={{ width: 52 }} />
          <div className="sk-box sk-pill" style={{ width: 82 }} />
          <div className="sk-box sk-pill" style={{ width: 112 }} />
          <div className="sk-box sk-pill" style={{ width: 76 }} />
          <div className="sk-box sk-circle" style={{ width: 40, height: 40 }} />
          <div className="sk-box sk-pill" style={{ width: 116, height: 38 }} />
        </div>
      </div>

      {/* Hero slider skeleton */}
      <div className="sk-slider">
        <div className="sk-slider-inner">
          <div className="sk-box sk-pill" style={{ width: 148, height: 24 }} />
          <div className="sk-box sk-line" style={{ width: 'min(520px, 85%)', height: 40 }} />
          <div className="sk-box sk-line" style={{ width: 'min(420px, 72%)', height: 40 }} />
          <div className="sk-box sk-line" style={{ width: 'min(380px, 75%)', height: 18, marginTop: 6 }} />
          <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
            <div className="sk-box sk-pill" style={{ width: 175, height: 42 }} />
            <div className="sk-box sk-pill" style={{ width: 155, height: 42 }} />
          </div>
        </div>
      </div>

      {/* Hero text + orb skeleton */}
      <div className="sk-hero">
        <div style={{ display: 'grid', gap: 14 }}>
          <div className="sk-box sk-line" style={{ width: '90%', height: 48 }} />
          <div className="sk-box sk-line" style={{ width: '72%', height: 48 }} />
          <div className="sk-box sk-line" style={{ width: '82%', height: 16, marginTop: 8 }} />
          <div className="sk-box sk-line" style={{ width: '68%', height: 16 }} />
          <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
            <div className="sk-box sk-pill" style={{ width: 180, height: 42 }} />
            <div className="sk-box sk-pill" style={{ width: 160, height: 42 }} />
          </div>
        </div>
        <div className="sk-orb-wrap">
          <div className="sk-box sk-circle sk-orb" />
        </div>
      </div>

      {/* Stats skeleton */}
      <section className="alt">
        <div className="stats">
          {[0, 1, 2, 3].map((idx) => (
            <div className="stat sk-stat" key={idx}>
              <div className="sk-box sk-line" style={{ width: 82, height: 38, margin: '0 auto 10px' }} />
              <div className="sk-box sk-line" style={{ width: '78%', height: 14, margin: '0 auto' }} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
