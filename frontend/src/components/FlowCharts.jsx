import { TextEffect, AnimatedStagger, AnimatedItem } from './MotionPrimitives';

const FLOW_DATA = [
  ['1950s to 1980s', 'Rules and expert systems', 'Hand written logic and statistical scoring'],
  ['1990s to 2000s', 'Machine learning', 'Models learn patterns directly from historical data'],
  ['2012 to 2017', 'Deep neural networks', 'Attention architectures scale language understanding'],
  ['2020 to 2023', 'Foundation models', 'General purpose reasoning across enterprise tasks'],
  ['Today', 'Retrieval and agents', 'Systems grounded in private enterprise records'],
];

const JOURNEY_DATA = [
  ['Step 1', 'Apply', 'Submit your profile for cohort review'],
  ['Step 2', 'Learn', 'Complete structured mentor led tracks'],
  ['Step 3', 'Build', 'Ship code on real company deliverables'],
  ['Step 4', 'Intern', 'Join active Synergy delivery squads'],
  ['Step 5', 'Grow', 'Lead reviews and mentor new cohorts'],
];

function StepGrid({ id, data }) {
  return (
    <AnimatedStagger className="steps-grid" style={{ '--cols': data.length }}>
      {data.map(([era, title, desc], i) => (
        <AnimatedItem
          key={title}
          className={`step-card${i === data.length - 1 ? ' is-last' : ''}`}
        >
          <div id={i === 0 ? id : undefined} className="step-head">
            <div className="step-num caption-3">{i + 1}</div>
            <span className="caption-3 step-era">{era}</span>
          </div>
          <h4 className="title-3">{title}</h4>
          <p className="body-6 card-mute">{desc}</p>
        </AnimatedItem>
      ))}
    </AnimatedStagger>
  );
}

export function AIEvolution() {
  return (
    <section id="evolution" className="section alt">
      <div className="container">
        <div className="section-head">
          <TextEffect as="h2" className="heading-2" stagger={0.05}>
            How modern AI systems came to be
          </TextEffect>
          <p className="body-3 section-sub reveal">
            From static rule engines to systems that reason over verified business data.
          </p>
        </div>
        <StepGrid id="flow" data={FLOW_DATA} />
      </div>
    </section>
  );
}

export function StudentJourney() {
  return (
    <div style={{ marginTop: 'var(--space-600)' }}>
      <div className="section-head">
        <TextEffect as="h3" className="heading-4" stagger={0.05}>
          The student journey
        </TextEffect>
        <p className="body-3 section-sub reveal">
          Five clear stages from open application to project delivery.
        </p>
      </div>
      <StepGrid id="journey" data={JOURNEY_DATA} />
    </div>
  );
}
