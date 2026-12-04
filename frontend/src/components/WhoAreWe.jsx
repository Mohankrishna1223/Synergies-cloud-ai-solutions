import { motion } from 'motion/react';
import PortalIcon from './Icons';
import { TextEffect, AnimatedStagger, AnimatedItem, EASE_BASE } from './MotionPrimitives';

const STUDENT_PORTAL_URL = 'https://learn.synergycloudai.com/student';

const KEY_FIGURES = [
  { value: '1 yr', label: 'Delivering directly for BFSI clients' },
  { value: '50+', label: 'Combined years of founder experience' },
  { value: '8 wks', label: '40 working days, one integrated project' },
  { value: '1', label: 'Deployed prototype: VoiceOps AI' },
];

const WHAT_WE_DO = [
  'BFSI application engineering for direct clients',
  'Microservices and backend architecture',
  'Agentic AI and Generative AI solutions',
  'Custom RAG systems and AI agents built to accelerate delivery',
];

const WHAT_WE_BRING = [
  'Three founders who still lead teams in industry today',
  'Production patterns rather than tutorial shortcuts',
  'Mentor reviews, code reviews, and a final individual viva',
  'A system you can walk through and defend in any interview',
];

const USUAL_EXPERIENCE = [
  'Concepts taught in isolation',
  'Toy datasets and single file projects',
  'Cloud and AI treated as separate subjects',
  'Little exposure to security, cost, and failure handling',
];

const OUR_APPROACH = [
  'Each concept introduced when the project needs it',
  'Telemetry, logs, runbooks, and incident thinking',
  'IAM, guardrails, budgets, and safe by default design',
  'Team workflow with branches, pull requests, and reviews',
];

const PILLARS = [
  { title: 'Practical first', desc: 'Every day ends with something built, not just something heard.' },
  { title: 'Industry grade', desc: 'Architecture patterns drawn from real BFSI client delivery.' },
  { title: 'Honest AI', desc: 'Evidence backed answers where not enough evidence is a valid output.' },
  { title: 'Own your work', desc: 'Individual contribution logs and a viva so everyone can explain the whole system.' },
];

const COFOUNDERS = [
  {
    initials: 'SU',
    name: 'Suresh',
    role: 'Co founder · Technical Lead at reputed companies · 15+ years',
    bio: 'Leads a team of 20 with deep expertise in microservices and backend development across BFSI domains. Has built multiple AI agents to accelerate engineering delivery and reliability.',
  },
  {
    initials: 'SB',
    name: 'Srinivas',
    role: 'Co founder · Technical Lead at reputed companies · 15+ years',
    bio: 'Leads a team of 20 with expertise in microservices architecture and hands on AI driven application development across banking and financial services domains.',
  },
];

const VOICEOPS_STEPS = [
  { num: '01', title: 'Ask', desc: 'Text or voice question in a React dashboard' },
  { num: '02', title: 'Validate', desc: '.NET 8 API checks identity and request' },
  { num: '03', title: 'Gather', desc: 'CloudWatch metrics and logs for the time window' },
  { num: '04', title: 'Retrieve', desc: 'Runbook passages from a Bedrock Knowledge Base' },
  { num: '05', title: 'Reason', desc: 'Bedrock model returns structured output' },
  { num: '06', title: 'Audit', desc: 'Evidence and answer recorded, then shown' },
];

const WEEKLY_PLAN = [
  { week: 'Week 1', title: 'Cloud foundations', desc: 'Regions, IAM, S3, and CloudWatch basics.' },
  { week: 'Week 2', title: 'Full stack build', desc: '.NET 8 APIs, React and TypeScript, Git workflow.' },
  { week: 'Week 3', title: 'Observability', desc: 'Metrics, logs, alarms, API Gateway, and Lambda.' },
  { week: 'Week 4', title: 'GenAI and LLMs', desc: 'Prompts, tokens, Bedrock, grounding, and evaluation.' },
  { week: 'Week 5', title: 'RAG', desc: 'Chunking, embeddings, knowledge bases, and citations.' },
  { week: 'Week 6', title: 'Voice, agents, security', desc: 'Transcribe, Polly, read only tools, prompt injection defences.' },
  { week: 'Week 7', title: 'Integration', desc: 'Authentication, resilience, deployment, mini hackathon.' },
  { week: 'Week 8', title: 'Ship and defend', desc: 'Testing, documentation, demo, and individual viva.' },
];

const TECH_STACK = [
  'React + TypeScript',
  'ASP.NET Core (.NET 8)',
  'AWS',
  'S3',
  'API Gateway + Lambda',
  'CloudWatch',
  'Amazon Bedrock',
  'Bedrock Knowledge Bases',
  'Transcribe + Polly',
  'Cognito',
  'GitHub',
];

const SAFETY_STANDARDS = [
  'Read only MVP: recommend actions, never execute automated changes',
  'Synthetic data only with zero real customer data or credentials',
  'Least privilege IAM policies, budgets, and usage alerts',
  'Guardrails and tested defences against prompt injection',
];

const ELIGIBILITY = [
  'All B.Tech students across CSE, IT, AI and ML, and related fields',
  'Basic programming in C, C++, Java, Python, or C#',
  'Understanding of HTTP and JSON; SQL helpful',
  'Own laptop, steady internet, 3 to 4 hours a day',
];

const ASSESSMENT = [
  { area: 'Cloud and AWS', marks: 20 },
  { area: '.NET and frontend', marks: 15 },
  { area: 'GenAI and LLMs', marks: 15 },
  { area: 'RAG implementation', marks: 15 },
  { area: 'Voice AI', marks: 10 },
  { area: 'Security and testing', marks: 10 },
  { area: 'Individual viva', marks: 10 },
  { area: 'Documentation', marks: 5 },
];

export default function WhoAreWe({ onBack }) {
  return (
    <div id="who-are-we">
      {/* Intro Band */}
      <section className="section">
        <div className="container">
          {onBack && (
            <div style={{ marginBottom: 'var(--space-300)' }}>
              <button type="button" className="btn button-sm" onClick={onBack}>
                Back to home
              </button>
            </div>
          )}

          <div className="who-hero">
            <span className="tag caption-3">Synergy Cloud AI Solutions · Catalogue</span>

            <h1 className="heading-1" style={{ maxWidth: 680 }}>
              <TextEffect as="span" className="hero-heading" inView={false} stagger={0.05}>
                Real systems are not built in a classroom.
              </TextEffect>{' '}
              <span style={{ color: 'var(--brand)' }}>We show you how they are.</span>
            </h1>

            <p className="body-3 section-sub" style={{ maxWidth: 680 }}>
              An 8 week, project based internship from a BFSI engineering company that has spent
              its first year delivering directly for clients, led by founders with decades of
              production experience.
            </p>
          </div>

          <AnimatedStagger className="grid-4" style={{ marginTop: 'var(--space-500)' }}>
            {KEY_FIGURES.map((item) => (
              <AnimatedItem className="card" key={item.value}>
                <span className="heading-3" style={{ color: 'var(--brand)' }}>
                  {item.value}
                </span>
                <span className="body-6 card-mute">{item.label}</span>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* 01 Who We Are */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="caption-3" style={{ color: 'var(--brand)' }}>
              01 · Who we are
            </span>
            <TextEffect as="h2" className="heading-2" stagger={0.05}>
              Engineering expertise informed by practical industry experience.
            </TextEffect>
            <p className="body-3 section-sub">
              Synergy Cloud AI Solutions builds software for banking, financial services, and
              insurance. Our teaching comes directly from live delivery: real constraints, code
              reviews, and real accountability when systems run in production.
            </p>
          </div>

          <div className="compare-grid">
            <div className="card">
              <div className="card-body">
                <h3 className="heading-6">What we do</h3>
                <ul className="clean-list">
                  {WHAT_WE_DO.map((line) => (
                    <li className="body-6 card-mute" key={line}>
                      <PortalIcon name="check" size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card connect-panel">
              <div className="card-body">
                <h3 className="heading-6" style={{ color: 'var(--brand)' }}>
                  What we bring to students
                </h3>
                <ul className="clean-list">
                  {WHAT_WE_BRING.map((line) => (
                    <li className="body-6" style={{ color: '#e4e4e7' }} key={line}>
                      <PortalIcon name="check" size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Our Thinking */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="caption-3" style={{ color: 'var(--brand)' }}>
              02 · Our thinking
            </span>
            <TextEffect as="h2" className="heading-2" stagger={0.05}>
              College teaches the parts. Production needs the whole.
            </TextEffect>
            <p className="body-3 section-sub">
              Engineering education covers topics one at a time. Production systems require cloud,
              backend, frontend, security, cost, and AI operating together under real constraints.
            </p>
          </div>

          <div className="compare-grid">
            <div className="card">
              <div className="card-body">
                <h3 className="heading-6">What students usually see</h3>
                <ul className="clean-list">
                  {USUAL_EXPERIENCE.map((line) => (
                    <li className="body-6 card-mute" key={line}>
                      <PortalIcon name="arrow-right" size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card connect-panel">
              <div className="card-body">
                <h3 className="heading-6" style={{ color: 'var(--brand)' }}>
                  What we teach instead
                </h3>
                <ul className="clean-list">
                  {OUR_APPROACH.map((line) => (
                    <li className="body-6" style={{ color: '#e4e4e7' }} key={line}>
                      <PortalIcon name="check" size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <AnimatedStagger className="grid-4" style={{ marginTop: 'var(--space-400)' }}>
            {PILLARS.map((pillar) => (
              <AnimatedItem className="card" key={pillar.title}>
                <div className="card-body">
                  <h4 className="title-2">{pillar.title}</h4>
                  <p className="body-6 card-mute">{pillar.desc}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* 03 Founders */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="caption-3" style={{ color: 'var(--brand)' }}>
              03 · Founders
            </span>
            <TextEffect as="h2" className="heading-2" stagger={0.05}>
              The people behind the program.
            </TextEffect>
          </div>

          <div className="card founder-lead">
            <div className="founder-avatar title-1" aria-hidden="true">
              ML
            </div>
            <div className="card-body" style={{ gap: 'var(--space-200)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="tag caption-3">Founder</span>
                <span className="tag caption-3" style={{ color: 'var(--brand)', borderColor: 'var(--brand)' }}>
                  20+ years experience
                </span>
              </div>
              <div>
                <h3 className="heading-4">Maddila Lokeshwara Rao</h3>
                <p className="body-5 card-mute" style={{ marginTop: 4 }}>
                  Senior Technical Architect at reputed companies · Founder, Synergy Cloud AI Solutions
                </p>
              </div>
              <p className="body-6 card-mute">
                Lokesh has over 20 years of software engineering experience across BFSI domains and
                leads three engineering teams at reputed enterprise companies. He specializes in system
                design, solution architecture, microservices, and AI agents built with the AWS
                Strands Agents framework and custom RAG workflows.
              </p>
              <div className="tags-row">
                {['Developer', 'Database Architect', 'System Architect', 'System Designer', 'Agentic and GenAI'].map((tag) => (
                  <span className="tag caption-4" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="compare-grid" style={{ marginTop: 'var(--space-300)' }}>
            {COFOUNDERS.map((person) => (
              <div className="card" key={person.name}>
                <div className="card-body" style={{ gap: 'var(--space-200)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-200)' }}>
                    <div className="founder-avatar-sm title-3" aria-hidden="true">
                      {person.initials}
                    </div>
                    <div>
                      <h3 className="title-1">{person.name}</h3>
                      <p className="caption-2 card-mute">{person.role}</p>
                    </div>
                  </div>
                  <p className="body-6 card-mute">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 The Internship: VoiceOps AI */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="caption-3" style={{ color: 'var(--brand)' }}>
              04 · The internship
            </span>
            <TextEffect as="h2" className="heading-2" stagger={0.05}>
              Build VoiceOps AI, an operations assistant that explains incidents.
            </TextEffect>
            <p className="body-3 section-sub">
              A user asks why the Checkout API is unhealthy. The application gathers service
              telemetry and runbook knowledge, then returns an evidence backed diagnosis with safe
              next steps. Students work with synthetic traffic and strictly read only tools.
            </p>
          </div>

          <AnimatedStagger className="grid-3">
            {VOICEOPS_STEPS.map((step) => (
              <AnimatedItem className="step-card" key={step.num}>
                <div className="step-head">
                  <div className="step-num caption-3">{step.num}</div>
                  <h3 className="title-2">{step.title}</h3>
                </div>
                <p className="body-6 card-mute">{step.desc}</p>
              </AnimatedItem>
            ))}
          </AnimatedStagger>

          <div className="section-head" style={{ marginTop: 'var(--space-600)' }}>
            <h3 className="heading-4">Eight weeks, one integrated project</h3>
          </div>

          <AnimatedStagger className="grid-4">
            {WEEKLY_PLAN.map((item) => (
              <AnimatedItem className="card" key={item.week}>
                <div className="card-body">
                  <span className="caption-3" style={{ color: 'var(--brand)' }}>
                    {item.week}
                  </span>
                  <h4 className="title-2">{item.title}</h4>
                  <p className="body-6 card-mute">{item.desc}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* 05 Stack, Standards & Assessment */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="caption-3" style={{ color: 'var(--brand)' }}>
              05 · Stack and standards
            </span>
            <TextEffect as="h2" className="heading-2" stagger={0.05}>
              Tools engineering teams use in production.
            </TextEffect>
          </div>

          <div className="tags-row" style={{ marginBottom: 'var(--space-400)' }}>
            {TECH_STACK.map((tool) => (
              <span className="tag caption-3" key={tool}>
                {tool}
              </span>
            ))}
          </div>

          <div className="compare-grid">
            <div className="card">
              <div className="card-body">
                <h3 className="heading-6">Safety by design</h3>
                <ul className="clean-list">
                  {SAFETY_STANDARDS.map((line) => (
                    <li className="body-6 card-mute" key={line}>
                      <PortalIcon name="shield-check" size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="heading-6">Who can join</h3>
                <ul className="clean-list">
                  {ELIGIBILITY.map((line) => (
                    <li className="body-6 card-mute" key={line}>
                      <PortalIcon name="users" size={16} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 'var(--space-400)' }}>
            <div className="card-body" style={{ gap: 'var(--space-300)' }}>
              <div>
                <h3 className="heading-5">How you are assessed</h3>
                <p className="body-6 card-mute">100 total marks with a 60 mark pass threshold</p>
              </div>

              <div className="rubric-list">
                {ASSESSMENT.map((row) => (
                  <div className="rubric-row" key={row.area}>
                    <span className="body-5">{row.area}</span>
                    <div className="rubric-track" aria-hidden="true">
                      <motion.div
                        className="rubric-fill"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: row.marks / 20 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.65, ease: EASE_BASE }}
                      />
                    </div>
                    <span className="body-4" style={{ textAlign: 'right' }}>
                      {row.marks}
                    </span>
                  </div>
                ))}
              </div>

              <p className="body-6 card-mute">
                Graduates finish with a complete code repository, architecture and API documentation,
                test evidence, a deployment guide, a project report, and a 15 minute live demo
                covering at least two incident scenarios.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-100)' }}>
                <a
                  href={STUDENT_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn solid button-md"
                >
                  Visit internship portal
                  <PortalIcon name="arrow-up-right" size={16} />
                </a>
                <a href="#support" className="btn button-md">
                  Contact support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
