import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Camera,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  ShieldAlert,
  X,
} from 'lucide-react';
import { ProjectCover } from './ProjectCover';
import { GitHubIcon } from '../ui/BrandIcons';
import { AuroraCard } from '../ui/AuroraCard';

function hexToRgbString(hex, fallback) {
  if (!hex || !hex.startsWith('#')) return fallback;
  const clean = hex.slice(1);
  if (clean.length !== 6) return fallback;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return fallback;
  return `${r}, ${g}, ${b}`;
}

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onWheel = (e) => {
      const panel = panelRef.current;
      if (!panel || !panel.contains(e.target)) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const hex = project.accentColor || '#00D9F5';
  const rgb = project.accentRgb || '0, 217, 245';
  const rgb2 = hexToRgbString(project.accentSecondary, rgb);
  const modalAccent = { rgb, rgb2, hex };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#05060C]/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Product Case Study Dialog reusing exact AuroraCard lighting */}
      <motion.div
        ref={panelRef}
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl"
      >
        <AuroraCard
          accent={modalAccent}
          intensity="medium"
          beam
          tilt={false}
          className="overflow-hidden !rounded-3xl"
          contentClassName="max-h-[90vh] overflow-y-auto overscroll-contain"
        >
          {/* Large Conceptual Product Artwork Header */}
          <div className="relative">
            <ProjectCover project={project} className="h-56 w-full sm:h-72" inModal />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project case study"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#05060C]/85 text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-white/50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8 lg:p-10"
          >
            {/* Metadata Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="rounded-full border px-3 py-1 font-mono text-xs font-medium"
                style={{
                  borderColor: `rgba(${rgb}, 0.4)`,
                  backgroundColor: `rgba(${rgb}, 0.12)`,
                  color: hex,
                }}
              >
                {project.projectType}
              </span>
              {project.ownership && project.ownership !== project.projectType && (
                <span className="rounded-full border border-slate-400/25 bg-[#111827] px-3 py-1 font-mono text-xs text-[#E2E8F0]">
                  {project.ownership}
                </span>
              )}
              {project.status && (
                <span className="rounded-full border border-slate-400/20 bg-[#111827] px-3 py-1 font-mono text-xs text-[#94A3B8]">
                  {project.status}
                </span>
              )}
            </div>

            <h3
              id="project-modal-title"
              className="mt-5 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl"
            >
              {project.name}
            </h3>
            <p className="mt-1.5 text-base font-medium" style={{ color: hex }}>
              {project.subtitle}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {project.description}
            </p>

            {project.scopeNote && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-400/20 bg-[#111827]/75 p-4 text-sm text-[#94A3B8]">
                {project.id === 'deptrust-ai' ? (
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" style={{ color: hex }} aria-hidden="true" />
                ) : (
                  <Info className="mt-0.5 h-5 w-5 shrink-0" style={{ color: hex }} aria-hidden="true" />
                )}
                <p className="leading-relaxed">{project.scopeNote}</p>
              </div>
            )}

            {/* Actual Application Screenshots Gallery */}
            {project.screenshots?.length > 0 && (
              <div className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                    <Camera className="h-4 w-4" style={{ color: hex }} aria-hidden="true" />
                    <span>Actual Application Screenshots</span>
                  </h4>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    Captured from Live Site
                  </span>
                </div>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <figure
                      key={shot.src}
                      className="overflow-hidden rounded-2xl border border-slate-400/20 bg-[#05060C]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/12] w-full object-cover object-top"
                      />
                      {shot.caption && (
                        <figcaption className="border-t border-white/10 px-3.5 py-2.5 text-xs text-[#94A3B8]">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {project.technologies.length > 0 && (
              <div className="mt-7">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                  <Layers className="h-4 w-4" style={{ color: hex }} aria-hidden="true" />
                  <span>Technology Stack</span>
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-slate-400/20 bg-[#111827]/85 px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.features.length > 0 && (
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                  Implemented Features
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-400/15 bg-[#111827]/65 px-4 py-3 text-sm text-[#F8FAFC]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: hex }} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.contributions.length > 0 && (
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                  Personal Contributions
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {project.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: hex,
                      boxShadow: `0 0 22px -8px rgba(${rgb}, 0.55)`,
                    }}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#05060C] transition-transform hover:-translate-y-0.5"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/40"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-400/20 bg-[#111827] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-slate-300/40"
              >
                Close
              </button>
            </div>
          </motion.div>
        </AuroraCard>
      </motion.div>
    </motion.div>
  );
}
