import PortalIcon from './Icons';

const CARDS = [
  {
    icon: 'cpu',
    t: 'RAG platforms',
    d: 'Retrieval assistants grounded in verified policy and product documentation.',
  },
  {
    icon: 'cloud',
    t: 'Cloud engineering',
    d: 'Scalable AWS architectures designed for regulated financial workloads.',
  },
  {
    icon: 'shield-check',
    t: 'Responsible governance',
    d: 'Audit trails, output explainability, and access controls built from day one.',
  },
];

export default function AppliedAI() {
  return (
    <section id="insights" className="section alt">
      <div className="container">
        <div className="section-head reveal">
          <h2 className="heading-2">Applied AI architecture</h2>
          <p className="body-3 section-sub">
            Systems designed for deterministic auditability, low latency, and regulated environments.
          </p>
        </div>

        <div className="grid-3 reveal">
          {CARDS.map((c) => (
            <div className="card" key={c.t}>
              <div className="card-body">
                <div className="ico">
                  <PortalIcon name={c.icon} />
                </div>
                <h3 className="title-2">{c.t}</h3>
                <p className="body-6 card-mute">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
