import PortalIcon from './Icons';

const CARDS = [
  {
    num: '01',
    icon: 'cpu',
    t: 'RAG platforms',
    d: 'Retrieval assistants grounded in verified policy and product documentation.',
    spec: 'Private document indexing',
  },
  {
    num: '02',
    icon: 'cloud',
    t: 'Cloud engineering',
    d: 'Scalable AWS architectures designed for regulated financial workloads.',
    spec: 'AWS and DynamoDB',
  },
  {
    num: '03',
    icon: 'shield-check',
    t: 'Responsible governance',
    d: 'Audit trails, output explainability, and access controls built from day one.',
    spec: 'Traceable outputs',
  },
];

export default function AppliedAI() {
  return (
    <section id="insights" className="section">
      <div className="container">
        <div className="section-head reveal">
          <h2 className="heading-2">Applied AI architecture</h2>
          <p className="body-3 section-sub">
            Systems designed for deterministic auditability, low latency, and regulated environments.
          </p>
        </div>

        <div className="spec-list reveal">
          {CARDS.map((c) => (
            <div className="spec-row" key={c.t}>
              <div className="spec-index">
                <PortalIcon name={c.icon} />
              </div>
              <div className="spec-content">
                <span className="caption-3" style={{ color: 'var(--brand)' }}>
                  {c.num}
                </span>
                <h3 className="title-2">{c.t}</h3>
                <p className="body-6 card-mute">{c.d}</p>
              </div>
              <div>
                <span className="tag caption-3">{c.spec}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
