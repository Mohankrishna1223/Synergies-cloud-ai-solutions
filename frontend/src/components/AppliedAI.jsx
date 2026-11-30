import PortalIcon from './Icons';

const CARDS = [
  { icon: 'cpu',          t: 'RAG Platforms',      d: 'Retrieval-augmented assistants grounded in policy and product documents.' },
  { icon: 'cloud',        t: 'Cloud Engineering',  d: 'Secure, scalable AWS-based architectures for regulated industries.' },
  { icon: 'shield-check', t: 'Responsible AI',     d: 'Audit trails, explainability and governance built in from day one.' },
];

export default function AppliedAI() {
  return (
    <section id="insights">
      <h2 className="reveal">Applied AI</h2>
      <p className="sub reveal">Systems that learn. Outcomes that compound.</p>
      <div className="grid reveal">
        {CARDS.map((c, i) => (
          <div className="card" key={i}>
            <div className="ico">
              <PortalIcon name={c.icon} />
            </div>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
