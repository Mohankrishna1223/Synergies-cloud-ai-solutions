import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const EASE_BASE = [0.22, 1, 0.36, 1];

export function TextEffect({
  children,
  as = 'p',
  className = '',
  per = 'word',
  delay = 0,
  stagger = 0.045,
  inView = true,
}) {
  const text = typeof children === 'string' ? children : '';
  const segments = per === 'char' ? Array.from(text) : text.split(' ');
  const MotionTag = motion[as] || motion.p;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE_BASE },
    },
  };

  const triggerProps = inView
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.25 },
      }
    : {
        initial: 'hidden',
        animate: 'visible',
      };

  return (
    <MotionTag className={className} variants={containerVariants} {...triggerProps}>
      {segments.map((seg, idx) => (
        <span key={`${seg}-${idx}`} style={{ display: 'inline-block' }}>
          <motion.span variants={itemVariants} style={{ display: 'inline-block' }}>
            {seg === ' ' ? '\u00A0' : seg}
          </motion.span>
          {per === 'word' && idx < segments.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </MotionTag>
  );
}

export function TextLoop({ items, interval = 2800, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!Array.isArray(items) || items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [items, interval]);

  return (
    <span className={className} style={{ display: 'inline-grid', overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={items[index]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: EASE_BASE }}
          style={{ display: 'inline-block' }}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function InViewReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EASE_BASE }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedStagger({ children, className = '', style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedItem({ children, className = '', style }) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_BASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
