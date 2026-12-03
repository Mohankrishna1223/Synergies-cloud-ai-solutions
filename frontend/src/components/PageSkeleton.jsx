export default function PageSkeleton() {
  return (
    <div className="page-skeleton" aria-busy="true" aria-label="Loading Synergy Cloud AI Solutions">
      <div className="header-wrap">
        <div className="header" style={{ width: '100%', maxWidth: 960, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="sk-box sk-circle" style={{ width: 32, height: 32 }} />
            <div className="sk-box" style={{ width: 120, height: 16 }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="sk-box sk-pill sk-hide-mobile" style={{ width: 64, height: 24 }} />
            <div className="sk-box sk-pill sk-hide-mobile" style={{ width: 80, height: 24 }} />
            <div className="sk-box sk-circle" style={{ width: 40, height: 40 }} />
            <div className="sk-box" style={{ width: 80, height: 32 }} />
          </div>
        </div>
      </div>

      <section className="section hero-section">
        <div className="container">
          <div className="hero-grid">
            <div style={{ display: 'grid', gap: 24 }}>
              <div className="sk-box sk-pill" style={{ width: 240, height: 24 }} />
              <div style={{ display: 'grid', gap: 12 }}>
                <div className="sk-box" style={{ width: '90%', height: 48 }} />
                <div className="sk-box" style={{ width: '75%', height: 48 }} />
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                <div className="sk-box" style={{ width: '88%', height: 16 }} />
                <div className="sk-box" style={{ width: '72%', height: 16 }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div className="sk-box" style={{ width: 160, height: 40 }} />
                <div className="sk-box" style={{ width: 160, height: 40 }} />
              </div>
            </div>

            <div className="hero-visual-frame">
              <div className="sk-box" style={{ width: '100%', aspectRatio: '16 / 10' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8 }}>
                <div className="sk-box" style={{ width: 140, height: 20 }} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <div className="sk-box" style={{ width: 64, height: 24 }} />
                  <div className="sk-box" style={{ width: 64, height: 24 }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="grid-4">
            {[0, 1, 2, 3].map((idx) => (
              <div className="card" key={idx}>
                <div className="sk-box" style={{ width: 80, height: 32 }} />
                <div className="sk-box" style={{ width: '78%', height: 16 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
