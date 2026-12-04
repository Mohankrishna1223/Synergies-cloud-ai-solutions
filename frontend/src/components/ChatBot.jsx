import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PortalIcon from './Icons';
import { API_BASE } from '../config';
import { EASE_BASE } from './MotionPrimitives';

const FAQ = {
  'What internships are open?':
    'Open Internships in the top menu and select Visit internship portal to browse open roles.',
  'What BFSI solutions do you offer?':
    'Loan origination, transaction anomaly detection, claims routing, underwriting summaries, portfolio insights, and regulatory tracking.',
  'Which tech stack do you use?':
    'React frontends, Python FastAPI services, and AWS cloud infrastructure including DynamoDB.',
  'How do I apply?':
    'Select Internships in the menu and click Visit internship portal to enroll at learn.synergycloudai.com.',
};

export default function ChatBot({ open, onClose }) {
  const [msgs, setMsgs] = useState([
    { t: 'Welcome to Synergy AI assistant. Ask a question or select a topic below.', c: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const msgsRef = useRef(null);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs]);

  const ask = async (q) => {
    setMsgs((m) => [...m, { t: q, c: 'me' }]);
    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMsgs((m) => [
        ...m,
        {
          t:
            data?.reply ||
            FAQ[q] ||
            'Your note has been logged. Reach out at askhr@synergycloudai.com for direct follow up.',
          c: 'bot',
        },
      ]);
    } catch {
      const reply =
        FAQ[q] ||
        'Reach our team directly at askhr@synergycloudai.com or select Support in the navigation menu.';
      setMsgs((m) => [...m, { t: reply, c: 'bot' }]);
    }
  };

  const send = () => {
    if (input.trim()) {
      ask(input.trim());
      setInput('');
    }
  };

  return (
    <>
      <button
        id="fab"
        type="button"
        className="fab"
        aria-label={open ? 'Close Synergy AI assistant' : 'Open Synergy AI assistant'}
        onClick={onClose}
      >
        <PortalIcon name={open ? 'close' : 'message-square'} size={20} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="chat"
            className="chat-panel open"
            role="dialog"
            aria-label="Synergy AI assistant"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_BASE }}
          >
            <div className="ch">
              <span className="title-4">Synergy AI</span>
              <button type="button" onClick={onClose} aria-label="Close assistant">
                <PortalIcon name="close" size={18} />
              </button>
            </div>

            <div className="msgs" ref={msgsRef}>
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  className={`msg body-6 ${m.c}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE_BASE }}
                >
                  {m.t}
                </motion.div>
              ))}
            </div>

            <div className="qs-list">
              {Object.keys(FAQ).map((q) => (
                <button key={q} type="button" className="caption-2" onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>

            <div className="cin">
              <input
                className="body-6"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask a question"
                aria-label="Ask a question"
              />
              <button type="button" onClick={send} aria-label="Send message">
                <PortalIcon name="send" size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
