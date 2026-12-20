import React from 'react';
import { RevealBlock, TextMaskReveal } from '../motion/MotionPrimitives';

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  accentColor = '#22D3EE',
  className = '',
}) {
  return (
    <div className={`mb-12 max-w-3xl md:mb-16 ${className}`}>
      <RevealBlock yOffset={12}>
        <div className="mb-4 flex items-center gap-3">
          <span
            className="h-px w-8 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${accentColor}, transparent)`,
            }}
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
            <span style={{ color: accentColor }}>{index}</span> &mdash; {eyebrow}
          </span>
        </div>
      </RevealBlock>

      <h2 className="font-display text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.1] font-bold tracking-tight text-[#F8FAFC]">
        <TextMaskReveal>{title}</TextMaskReveal>
      </h2>

      {description && (
        <RevealBlock delay={0.08} yOffset={12}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {description}
          </p>
        </RevealBlock>
      )}
    </div>
  );
}
