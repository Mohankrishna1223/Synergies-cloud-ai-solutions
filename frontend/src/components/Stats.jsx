import { AnimatedStagger, AnimatedItem } from './MotionPrimitives';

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
        <AnimatedStagger className="grid-4">
          {PORTAL_METRICS.map((item) => (
            <AnimatedItem className="card" key={item.label} style={{ textAlign: 'center', alignItems: 'center' }}>
              <span className="heading-3" style={{ color: 'var(--brand)' }}>
                {item.value}
              </span>
              <span className="body-6 card-mute">{item.label}</span>
            </AnimatedItem>
          ))}
        </AnimatedStagger>
      </div>
    </section>
  );
}
