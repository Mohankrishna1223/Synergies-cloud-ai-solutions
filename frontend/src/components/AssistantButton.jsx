import { useEffect, useRef, useState } from 'react';

export default function AssistantButton({ open, onToggle, reply }) {
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  const interaction = useRef({ until: 0, looking: false, open });

  function wave() {
    interaction.current.until = performance.now() + 1900;
  }

  useEffect(() => {
    interaction.current.open = open;
    wave();
  }, [open, reply]);

  useEffect(() => {
    window.addEventListener('hashchange', wave);
    return () => window.removeEventListener('hashchange', wave);
  }, []);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let scene;
    let frame;
    let previous = 0;
    let raised = 1;
    let looking = 0;

    function animate(now) {
      const state = interaction.current;
      const greeting = now < state.until;
      const moving = greeting || raised > 0.01 || state.looking;
      frame = requestAnimationFrame(animate);
      if (now - previous < (moving ? 30 : 64)) return;
      previous = now;
      raised += (Number(greeting) - raised) * 0.23;
      looking += (Number(state.looking) - looking) * 0.18;
      scene.draw(now / 1000, raised, looking, state.open);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (motion.matches || document.hidden) {
        setReady(false);
        return;
      }
      if (scene) {
        wave();
        animate(performance.now());
        setReady(true);
      }
    }

    async function load() {
      if (motion.matches || scene) return;
      try {
        const { createAssistant } = await import('./assistantScene');
        if (disposed || scene || motion.matches) return;
        scene = createAssistant(canvas.current);
        update();
      } catch {
        // Keep the rendered portrait as the launcher on devices without WebGL.
        setReady(false);
      }
    }
    function preferenceChanged() {
      update();
      load();
    }
    load();
    motion.addEventListener('change', preferenceChanged);
    document.addEventListener('visibilitychange', update);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', preferenceChanged);
      document.removeEventListener('visibilitychange', update);
      scene?.dispose();
    };
  }, []);

  return (
    <button id="fab" type="button" className="fab"
      aria-label={open ? 'Close Synergy AI assistant' : 'Open Synergy AI assistant'}
      aria-expanded={open} aria-controls={open ? 'chat' : undefined}
      onPointerEnter={() => { interaction.current.looking = true; wave(); }}
      onPointerLeave={() => { interaction.current.looking = false; }}
      onFocus={wave} onClick={onToggle}>
      {!ready && <img src="/assistant.webp" alt="" />}
      <canvas ref={canvas} hidden={!ready} aria-hidden="true" />
      {!open && <span className="assistant-hello" aria-hidden="true">Hi there!</span>}
    </button>
  );
}
