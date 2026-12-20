import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Scroll-triggered editorial slide/settle block.
 * Keeps content at opacity: 1 at all times so rapid wheel scrolling or hash jumps
 * never leave headings or cards invisible, while delivering smooth directional motion.
 */
export function RevealBlock({
  children,
  delay = 0,
  className = '',
  yOffset = 18,
  xOffset = 0,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || settled) return;
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setSettled(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.05) {
      setSettled(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setSettled(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [shouldReduceMotion, settled]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const clampedY = Math.max(-22, Math.min(22, yOffset));
  const clampedX = Math.max(-24, Math.min(24, xOffset));

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={settled ? { x: 0, y: 0 } : { x: clampedX, y: clampedY }}
      transition={{
        duration: 0.42,
        delay: Math.min(delay, 0.1),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial heading reveal.
 * Renders visibly at opacity: 1 while gently gliding into place.
 */
export function TextMaskReveal({ children, delay = 0, immediate = false, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.42, delay: Math.min(delay, 0.14), ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <RevealBlock delay={delay} yOffset={14} className={className}>
      {children}
    </RevealBlock>
  );
}

export function StaggerContainer({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className = '' }) {
  return (
    <RevealBlock yOffset={16} className={className}>
      {children}
    </RevealBlock>
  );
}

/**
 * Pointer-reactive magnetic pull wrapper using rAF + direct DOM transform (zero React re-renders).
 */
export function MagneticWrap({ children, strength = 0.2, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = null;

    const handleMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      const clientX = e.clientX;
      const clientY = e.clientY;
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dx = (clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (clientY - (rect.top + rect.height / 2)) * strength;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
    };

    const handleLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = 'translate3d(0px, 0px, 0)';
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      className={`inline-flex transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value ?? 0);

  useEffect(() => {
    const target = Number(value);
    if (!Number.isFinite(target)) {
      setDisplay(value);
      return;
    }
    if (shouldReduceMotion) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 550;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, shouldReduceMotion]);

  return <span ref={ref}>{display}</span>;
}
