import { StudentJourney } from './FlowCharts';
import PortalIcon from './Icons';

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
    t: 'Zero cost applications',
    d: 'Every student can apply to open internship tracks with no registration fee.',
  },
  {
    icon: 'users',
    t: 'Mentoring circles',
    d: 'Code reviews, architecture walkthroughs, and shared technical study groups.',
  },
];

export default function Community() {
  return (
    <section id="community" className="section alt">
      <div className="container">
        <div className="section-head reveal">
          <h2 className="heading-2">Built with the community</h2>
          <p className="body-3 section-sub">
            Synergy Cloud AI Solutions delivers enterprise software while training new engineers
            through an open internship program.
          </p>
        </div>

        <div className="grid-4 reveal">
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

        <StudentJourney />
      </div>
    </section>
  );
}
