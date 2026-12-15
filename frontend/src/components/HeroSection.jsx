import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useInView } from 'motion/react';
import PortalIcon from './Icons';

const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
function subscribeToMotion(callback) {
  preference.addEventListener('change', callback);
  return () => preference.removeEventListener('change', callback);
}

function PaymentScene() {
  const stage = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const elapsed = useRef(1);
  const visible = useInView(stage);
  const reduced = useSyncExternalStore(subscribeToMotion, () => preference.matches);
  const [paused, setPaused] = useState(false);
  const [scene, setScene] = useState(null);
  const [mode, setMode] = useState('poster');
  const active = visible && !paused && !reduced;

  useEffect(() => {
    if (reduced || navigator.connection?.saveData) {
      setMode('poster');
      return;
    }
    const mobile = matchMedia('(pointer: coarse)').matches;
    const canPlay = document.createElement('video').canPlayType('video/webm; codecs="vp9"');
    setMode(mobile && canPlay ? 'video' : 'scene');
  }, [reduced]);

  useEffect(() => {
    if (mode !== 'scene') return;
    const surface = canvas.current;
    let cards;
    let cancelled = false;
    import('./paymentCards').then(({ createCards }) => {
      if (cancelled) return;
      cards = createCards(surface);
      cards.draw(elapsed.current);
      setScene(cards);
    }).catch(() => {
      if (!cancelled) setMode('video');
    });
    return () => {
      cancelled = true;
      cards?.dispose();
      setScene(null);
    };
  }, [mode]);

  useEffect(() => {
    if (!active) return;
    if (mode === 'video') {
      const player = video.current;
      player.play().catch((error) => {
        if (error.name === 'NotAllowedError') setPaused(true);
      });
      return () => player.pause();
    }
    if (!scene || mode !== 'scene') return;
    const surface = canvas.current;
    let frame;
    let previous = performance.now();
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    function move(event) {
      const rect = surface.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
      targetY = (event.clientY - rect.top) / rect.height * 2 - 1;
    }
    function reset() {
      targetX = 0;
      targetY = 0;
    }
    function animate(time) {
      frame = requestAnimationFrame(animate);
      if (time - previous < 30) return;
      elapsed.current += Math.min(60, time - previous) / 1000;
      previous = time;
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      scene.draw(elapsed.current, x, y);
    }
    surface.addEventListener('pointermove', move);
    surface.addEventListener('pointerleave', reset);
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('pointerleave', reset);
    };
  }, [active, scene, mode]);

  return (
    <div className="payments" ref={stage}>
      {!scene && mode !== 'video' && <img src="/payments.webp" alt="" fetchPriority="high" />}
      {mode === 'scene' && <canvas ref={canvas} aria-hidden="true" />}
      {mode === 'video' && (
        <video ref={video} src="/payments.webm" poster="/payments.webp" loop muted playsInline
          aria-hidden="true" onError={() => setMode('poster')} />
      )}
      {mode !== 'poster' && (
        <button type="button" className="btn-icon" aria-label={paused ? 'Play animation' : 'Pause animation'}
          onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
      )}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="top" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>AI for financial<br />services.</h1>
          <p className="body-3 hero-sub">
            We help banks and insurers review loan applications, flag unusual payments and process claims with AI.
          </p>
          <div className="hero-cta">
            <a href="#bfsi" className="btn solid button-md">
              Explore solutions <PortalIcon name="arrow-right" size={18} />
            </a>
            <a href="https://learn.synergycloudai.com/student" className="btn button-md">
              <PortalIcon name="award" size={18} /> Student portal
            </a>
          </div>
        </div>
        <PaymentScene />
      </div>
    </section>
  );
}
