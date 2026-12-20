import React, { useEffect, useRef } from 'react';

export const AURORA_ACCENTS = {
  cyan: {
    rgb: '34, 211, 238',
    rgb2: '59, 130, 246',
    hex: '#22D3EE',
  },
  blue: {
    rgb: '59, 130, 246',
    rgb2: '34, 211, 238',
    hex: '#3B82F6',
  },
  indigo: {
    rgb: '99, 102, 241',
    rgb2: '59, 130, 246',
    hex: '#6366F1',
  },
  violet: {
    rgb: '139, 92, 246',
    rgb2: '196, 181, 253',
    hex: '#8B5CF6',
  },
  emerald: {
    rgb: '16, 185, 129',
    rgb2: '20, 184, 166',
    hex: '#10B981',
  },
  amber: {
    rgb: '245, 158, 11',
    rgb2: '251, 191, 36',
    hex: '#F59E0B',
  },
  crimson: {
    rgb: '244, 63, 94',
    rgb2: '251, 113, 133',
    hex: '#F43F5E',
  },
};

const INTENSITY_MAP = {
  subtle: 0.72,
  medium: 1,
  vivid: 1.28,
};

/**
 * Reusable Luminous Glass Card Component
 * - Updates pointer spotlight and subtle tilt via CSS variables + rAF (zero React re-renders)
 * - Supports custom accent colors, animated border beam, layered inner lighting, and reduced motion
 */
export function AuroraCard({
  as: Component = 'div',
  accent = 'cyan',
  intensity = 'medium',
  beam = true,
  interactive = true,
  tilt = true,
  className = '',
  contentClassName = '',
  style = {},
  children,
  ...rest
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !interactive || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let frameId = null;

    const handleMove = (event) => {
      if (frameId) cancelAnimationFrame(frameId);
      const clientX = event.clientX;
      const clientY = event.clientY;

      frameId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        el.style.setProperty('--pointer-x', `${x.toFixed(1)}px`);
        el.style.setProperty('--pointer-y', `${y.toFixed(1)}px`);
        el.style.setProperty('--pointer-active', '1');

        if (tilt) {
          const normX = (x / rect.width - 0.5) * 2;
          const normY = (y / rect.height - 0.5) * 2;
          el.style.setProperty('--tilt-x', `${(-normY * 2.0).toFixed(2)}deg`);
          el.style.setProperty('--tilt-y', `${(normX * 2.0).toFixed(2)}deg`);
        }
      });
    };

    const handleLeave = () => {
      if (frameId) cancelAnimationFrame(frameId);
      el.style.setProperty('--pointer-active', '0');
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [interactive, tilt]);

  const palette = typeof accent === 'string' ? AURORA_ACCENTS[accent] || AURORA_ACCENTS.cyan : accent;
  const intensityValue = INTENSITY_MAP[intensity] ?? 1;

  const mergedStyle = {
    '--aurora-rgb': palette.rgb,
    '--aurora-rgb-2': palette.rgb2,
    '--aurora-intensity': intensityValue,
    ...style,
  };

  return (
    <Component
      ref={cardRef}
      style={mergedStyle}
      className={`aurora-card ${beam ? 'aurora-card-beam' : ''} ${
        interactive ? 'aurora-card-interactive' : ''
      } ${className}`}
      {...rest}
    >
      <div aria-hidden="true" className="aurora-card-ambient" />
      <div aria-hidden="true" className="aurora-card-spotlight" />
      <div aria-hidden="true" className="aurora-card-topline" />
      <div className={`relative z-10 ${contentClassName}`}>{children}</div>
    </Component>
  );
}
