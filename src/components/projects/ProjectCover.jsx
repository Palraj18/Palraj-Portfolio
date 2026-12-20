import React, { useEffect, useRef, useState } from 'react';

const DOMAIN_LABELS = {
  'deptrust-ai': 'SECURITY ANALYZER',
  securecloud: 'CLOUD STORAGE',
  'healthlens-ai': 'HEALTHCARE AI',
  legalconnect: 'LEGAL ACCESS',
  gymevolve: 'FITNESS PLATFORM',
};

/**
 * Renders the project's local 1200x750 WebP conceptual artwork inside the 3D carousel and modal.
 * Uses eager loading & sync decoding so neighboring or sliding carousel cards never flash empty.
 */
export function ProjectCover({
  project,
  className = '',
  inModal = false,
  isCenter = false,
}) {
  const [hasError, setHasError] = useState(false);
  const coverRef = useRef(null);
  const parallaxRef = useRef(null);

  const hex = project.accentColor || '#00D9F5';
  const rgb = project.accentRgb || '0, 217, 245';
  const src = project.conceptualArtwork;
  const alt = `${project.name} 3D conceptual product artwork`;
  const domainLabel = DOMAIN_LABELS[project.id] || 'SOFTWARE SYSTEM';

  useEffect(() => {
    const container = coverRef.current;
    const imgWrap = parallaxRef.current;
    if (!container || !imgWrap || inModal || !isCenter) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let rafId = null;

    const handleMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      const clientX = e.clientX;
      const clientY = e.clientY;
      rafId = requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const normX = (clientX - rect.left) / rect.width - 0.5;
        const normY = (clientY - rect.top) / rect.height - 0.5;
        imgWrap.style.transform = `translate3d(${(-normX * 10).toFixed(1)}px, ${(-normY * 8).toFixed(1)}px, 0) scale(1.045)`;
      });
    };

    const handleLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      imgWrap.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
    };

    container.addEventListener('pointermove', handleMove, { passive: true });
    container.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, [inModal, isCenter]);

  return (
    <div
      ref={coverRef}
      className={`relative overflow-hidden bg-[#060911] select-none ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 42%, rgba(${rgb}, 0.14), rgba(5, 6, 12, 0.96) 82%)`,
      }}
    >
      {src && !hasError ? (
        <div
          ref={parallaxRef}
          className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            width={1200}
            height={750}
            loading="eager"
            decoding="sync"
            draggable={false}
            onError={() => setHasError(true)}
            style={{ objectPosition: project.coverPosition || 'center center' }}
            className={`h-full w-full object-cover opacity-100 transition-transform duration-500 ease-out ${
              isCenter ? 'group-hover:scale-[1.04]' : ''
            }`}
          />
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: hex }}>
              {domainLabel}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">{project.name}</p>
          </div>
        </div>
      )}

      {/* Subtle glass reflection sweep on center card hover */}
      {isCenter && !inModal && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[180%]"
        />
      )}

      {/* Clean minimal edge fade ONLY behind the lower card caption bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,6,12,0) 0%, rgba(5,6,12,0) 68%, rgba(5,6,12,0.52) 100%)',
        }}
      />

      {/* Top domain & conceptual artwork badges */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#05060C]/78 px-3 py-1 font-mono text-[10px] tracking-wider text-[#F8FAFC] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hex }} />
          <span>{domainLabel}</span>
        </div>

        {!inModal && (
          <div className="rounded-full border border-white/15 bg-[#05060C]/78 px-2.5 py-1 font-mono text-[10px] tracking-wide text-[#94A3B8] backdrop-blur-md">
            Conceptual Artwork
          </div>
        )}
      </div>

      {inModal && (
        <div className="pointer-events-none absolute right-4 bottom-4 rounded-full border border-white/15 bg-[#05060C]/82 px-2.5 py-1 font-mono text-[10px] tracking-wide text-[#94A3B8] backdrop-blur-md">
          Conceptual Artwork
        </div>
      )}
    </div>
  );
}
