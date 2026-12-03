import { useEffect, useRef, useState } from 'react';

const TAGLINE =
  'Practical AI systems built for regulated finance. Open engineering pathways designed for emerging talent.';

export default function TaglineReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = TAGLINE.split(' ');

  return (
    <section className="tagline-section section alt" aria-label="Core mission">
      <div className="container">
        <p className="heading-2 tagline-wrap" ref={ref}>
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`}>
              <span
                className={`tagline-word${visible ? ' is-lit' : ''}`}
                style={{ transitionDelay: visible ? `${Math.min(idx * 45, 680)}ms` : '0ms' }}
              >
                {word}
              </span>
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
