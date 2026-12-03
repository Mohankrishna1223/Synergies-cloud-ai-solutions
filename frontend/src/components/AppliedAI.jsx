import PortalIcon from './Icons';
import { TextEffect, AnimatedStagger, AnimatedItem } from './MotionPrimitives';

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
        <div className="section-head">
          <TextEffect as="h2" className="heading-2" stagger={0.05}>
            Applied AI architecture
          </TextEffect>
          <p className="body-3 section-sub reveal">
            Systems designed for deterministic auditability, low latency, and regulated environments.
          </p>
        </div>

        <AnimatedStagger className="spec-list">
          {CARDS.map((c) => (
            <AnimatedItem className="spec-row" key={c.t}>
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
            </AnimatedItem>
          ))}
        </AnimatedStagger>
      </div>
    </section>
  );
}
