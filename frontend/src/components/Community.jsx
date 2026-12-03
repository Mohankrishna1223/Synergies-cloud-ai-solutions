import { StudentJourney } from './FlowCharts';
import PortalIcon from './Icons';
import { TextEffect, AnimatedStagger, AnimatedItem } from './MotionPrimitives';

const CARDS = [
  {
    icon: 'layers',
    t: 'AI engineering services',
    d: 'Enterprise retrieval platforms and cloud engineering built for BFSI clients.',
  },
  {
    icon: 'rocket',
    t: 'Internal talent pipeline',
    d: 'Interns contribute to active delivery workflows and grow into full engineering roles.',
  },
  {
    icon: 'award',
    t: 'Cohort selection',
    d: 'Applicants are evaluated on engineering fundamentals and matched with mentor led tracks.',
  },
  {
    icon: 'users',
    t: 'Mentoring circles',
    d: 'Code reviews, architecture walkthroughs, and shared technical study groups.',
  },
];

export default function Community() {
  return (
    <section id="community" className="section">
      <div className="container">
        <div className="section-head">
          <TextEffect as="h2" className="heading-2" stagger={0.05}>
            Built with the community
          </TextEffect>
          <p className="body-3 section-sub reveal">
            Synergy Cloud AI Solutions delivers enterprise software while training new engineers
            through an open internship program.
          </p>
        </div>

        <AnimatedStagger className="grid-4">
          {CARDS.map((c) => (
            <AnimatedItem className="card" key={c.t}>
              <div className="card-body">
                <div className="ico">
                  <PortalIcon name={c.icon} />
                </div>
                <h3 className="title-2">{c.t}</h3>
                <p className="body-6 card-mute">{c.d}</p>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedStagger>

        <StudentJourney />
      </div>
    </section>
  );
}
