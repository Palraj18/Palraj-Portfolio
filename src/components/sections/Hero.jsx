import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, FileText, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { MagneticWrap, TextMaskReveal } from '../motion/MotionPrimitives';
import { HeroGravityPlayground } from '../hero/HeroGravityPlayground';

export function Hero({ resumeAvailable, onExploreProjects }) {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Pointer-responsive illumination via CSS variables + rAF (zero React re-renders)
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let frameId = null;

    const handleMove = (event) => {
      if (frameId) cancelAnimationFrame(frameId);
      const clientX = event.clientX;
      const clientY = event.clientY;
      frameId = requestAnimationFrame(() => {
        const rect = heroEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = clientX - rect.left;
        const y = clientY - rect.top;
        heroEl.style.setProperty('--hero-px', `${x.toFixed(1)}px`);
        heroEl.style.setProperty('--hero-py', `${y.toFixed(1)}px`);
        heroEl.style.setProperty('--hero-glow-opacity', '1');
      });
    };

    const handleLeave = () => {
      if (frameId) cancelAnimationFrame(frameId);
      heroEl.style.setProperty('--hero-glow-opacity', '0');
    };

    heroEl.addEventListener('pointermove', handleMove, { passive: true });
    heroEl.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      heroEl.removeEventListener('pointermove', handleMove);
      heroEl.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        '--hero-px': '50%',
        '--hero-py': '40%',
        '--hero-glow-opacity': '0',
      }}
      className="relative flex min-h-[86vh] items-center overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20 lg:min-h-[92vh] lg:pt-10 lg:pb-24"
    >
      {/* Large atmospheric lighting composition (feathered gradients without full-screen blur passes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-22%] left-[2%] h-[680px] w-[680px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(59, 130, 246, 0.07) 40%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-[2%] h-[720px] w-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(34, 211, 238, 0.07) 38%, transparent 70%)',
        }}
      />

      {/* Interactive cursor-responsive illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--hero-glow-opacity)',
          background:
            'radial-gradient(720px circle at var(--hero-px) var(--hero-py), rgba(34, 211, 238, 0.11), rgba(139, 92, 246, 0.05) 42%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 xl:gap-12">
          {/* Left Editorial Column (~46%) */}
          <div className="min-w-0">
            {/* Availability Indicator */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-[#111827]/75 px-4 py-1.5 backdrop-blur-md shadow-[0_0_26px_-8px_rgba(16,185,129,0.45)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                {!shouldReduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium tracking-wide text-[#F8FAFC] sm:text-sm">
                {profile.availability}
              </span>
            </motion.div>

            {/* Oversized Name Typography */}
            <h1 className="font-display font-bold tracking-tight text-[#F8FAFC]">
              <TextMaskReveal
                immediate
                delay={0.04}
                className="text-[clamp(2.5rem,5.8vw,5rem)] leading-[1.03]"
              >
                <span>Palraj </span>
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#C4B5FD] bg-clip-text text-transparent">
                  Thevar
                </span>
              </TextMaskReveal>
            </h1>

            {/* Professional Heading */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <TextMaskReveal
                immediate
                delay={0.12}
                className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-semibold tracking-tight text-[#F8FAFC]/95"
              >
                {profile.role}
              </TextMaskReveal>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-[#22D3EE] sm:inline-block" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD] sm:text-sm">
                MCA &apos;25–&apos;27 &bull; Mumbai
              </span>
            </div>

            {/* Supporting Focus */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16 }}
              className="mt-5 max-w-xl text-lg leading-relaxed font-medium text-[#F8FAFC]/90 sm:text-xl"
            >
              {profile.supportingFocus}
            </motion.p>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22 }}
              className="mt-3 max-w-xl text-base leading-relaxed text-[#94A3B8]"
            >
              {profile.intro}
            </motion.p>

            {/* Primary CTAs with Luminous Button Lighting */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.01, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  onClick={onExploreProjects}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-[#05060C] shadow-[0_0_38px_-6px_rgba(34,211,238,0.65)] transition-all hover:shadow-[0_0_52px_-2px_rgba(34,211,238,0.85)] sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-md"
                  />
                  <span className="relative z-10">Explore Projects</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </MagneticWrap>

              <MagneticWrap>
                {resumeAvailable ? (
                  <a
                    href={profile.resumePath}
                    download={profile.resumeFileName}
                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-[#111827]/75 px-6 py-3.5 text-sm font-medium text-[#F8FAFC] backdrop-blur-md shadow-[0_0_24px_-12px_rgba(139,92,246,0.45)] transition-all hover:border-[#22D3EE]/60 hover:bg-[#111827] hover:shadow-[0_0_32px_-6px_rgba(34,211,238,0.45)] sm:text-base"
                  >
                    <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <a
                    href="#resume"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-[#111827]/75 px-6 py-3.5 text-sm font-medium text-[#F8FAFC] backdrop-blur-md shadow-[0_0_24px_-12px_rgba(139,92,246,0.45)] transition-all hover:border-[#22D3EE]/60 hover:bg-[#111827] hover:shadow-[0_0_32px_-6px_rgba(34,211,238,0.45)] sm:text-base"
                  >
                    <FileText className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>Resume &amp; Contact</span>
                  </a>
                )}
              </MagneticWrap>
            </motion.div>

            {/* Social & Location Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-sm text-[#94A3B8]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                <MapPin className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>
          </div>

          {/* Right Composition: Interactive 3D Gravity Balls Playground */}
          <div className="relative min-w-0 flex items-end">
            <HeroGravityPlayground />
          </div>
        </div>
      </div>
    </section>
  );
}
