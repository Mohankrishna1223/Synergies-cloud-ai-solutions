const PORTAL_METRICS = [
  { value: '6', label: 'BFSI workflow modules' },
  { value: '3', label: 'Applied AI architecture pillars' },
  { value: '5', label: 'Structured internship stages' },
  { value: 'AWS', label: 'Cloud deployment infrastructure' },
];

export default function Stats() {
  return (
    <section className="section alt" aria-label="Portal overview">
      <div className="container">
        <div className="grid-4 reveal">
          {PORTAL_METRICS.map((item) => (
            <div className="card" key={item.label} style={{ textAlign: 'center', alignItems: 'center' }}>
              <span className="heading-3" style={{ color: 'var(--brand)' }}>
                {item.value}
              </span>
              <span className="body-6 card-mute">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
