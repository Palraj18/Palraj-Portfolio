import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Dumbbell,
  ExternalLink,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { projectCategories, projects } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { AuroraCard } from '../ui/AuroraCard';
import { ProjectCover } from '../projects/ProjectCover';
import { GitHubIcon } from '../ui/BrandIcons';
import { MagneticWrap } from '../motion/MotionPrimitives';

const ProjectModal = lazy(() =>
  import('../projects/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const PROJECT_ICONS = {
  'deptrust-ai': ShieldCheck,
  securecloud: Cloud,
  'healthlens-ai': Activity,
  legalconnect: Scale,
  gymevolve: Dumbbell,
};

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

function getAuroraAccent(project) {
  const rgb = project.accentRgb || '0, 217, 245';
  const hex = project.accentColor || '#00D9F5';
  const rgb2 = hexToRgbString(project.accentSecondary, rgb);
  return { rgb, rgb2, hex };
}

function getCircularOffset(index, activeIndex, total) {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

/**
 * Compact Interactive Lower Project Selector Card.
 * - Selected state directly reuses AuroraCard (exact Skills card lighting & glassmorphism).
 * - Inactive state keeps subtle static project-colored border matching Skills nested tiles.
 */
function ProjectSelectorCard({ project, isSelected, onSelect }) {
  const Icon = PROJECT_ICONS[project.id] || Layers;
  const accentObj = getAuroraAccent(project);

  const innerContent = (
    <div className="flex w-full min-w-0 items-center gap-3">
      <div
        className="relative h-9 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#05060C]"
        style={{
          borderColor: isSelected ? `rgba(${project.accentRgb}, 0.45)` : undefined,
        }}
      >
        <img
          src={project.conceptualArtwork}
          alt=""
          width={120}
          height={75}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover opacity-95 transition-transform duration-300 group-hover/sel:scale-105"
        />
        <span
          className="absolute right-0.5 bottom-0.5 flex h-4 w-4 items-center justify-center rounded bg-[#05060C]/85"
          style={{ color: project.accentColor }}
        >
          <Icon className="h-2.5 w-2.5" aria-hidden="true" />
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p
          className="truncate text-xs font-semibold transition-colors duration-300 sm:text-sm"
          style={{ color: isSelected ? '#F8FAFC' : '#CBD5E1' }}
        >
          {project.name}
        </p>
        <p
          className="truncate font-mono text-[10px] transition-colors duration-300"
          style={{ color: isSelected ? project.accentColor : '#94A3B8' }}
        >
          {project.projectType}
        </p>
      </div>

      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
          isSelected ? 'scale-100 opacity-95' : 'scale-75 opacity-35'
        }`}
        style={{
          backgroundColor: project.accentColor,
          boxShadow: isSelected ? `0 0 8px rgba(${project.accentRgb}, 0.65)` : 'none',
        }}
      />
    </div>
  );

  if (isSelected) {
    return (
      <AuroraCard
        as="button"
        type="button"
        onClick={onSelect}
        aria-pressed="true"
        accent={accentObj}
        intensity="medium"
        beam
        tilt={false}
        className="group/sel min-w-0 !rounded-2xl p-2.5 text-left"
        contentClassName="w-full"
      >
        {innerContent}
      </AuroraCard>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed="false"
      style={{
        borderColor: `rgba(${project.accentRgb}, 0.20)`,
      }}
      className="group/sel flex min-w-0 items-center rounded-2xl border bg-[#090C15]/75 p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#111827]/85"
    >
      {innerContent}
    </button>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const dragStartRef = useRef(null);
  const didDragRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return projects;
    return projects.filter((p) => p.filterTags.includes(selectedCategory));
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { all: projects.length };
    for (const cat of projectCategories) {
      if (cat.id !== 'all') {
        counts[cat.id] = projects.filter((p) => p.filterTags.includes(cat.id)).length;
      }
    }
    return counts;
  }, []);

  const total = filteredProjects.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const selectedProject = filteredProjects[safeIndex] || projects[0];
  const hasMultiple = total > 1;

  // Preload selected artwork + immediate neighbors
  useEffect(() => {
    if (typeof window === 'undefined' || total === 0) return;
    const indicesToPreload = new Set([
      safeIndex,
      (safeIndex - 1 + total) % total,
      (safeIndex + 1) % total,
    ]);
    indicesToPreload.forEach((idx) => {
      const p = filteredProjects[idx];
      if (p?.conceptualArtwork) {
        const img = new window.Image();
        img.src = p.conceptualArtwork;
      }
    });
  }, [safeIndex, total, filteredProjects]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 639px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  const handleCategoryChange = (catId) => {
    if (catId === selectedCategory) return;
    setSelectedCategory(catId);
    setActiveIndex(0);
    setDragOffsetPx(0);
  };

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [hasMultiple, total]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [hasMultiple, total]);

  const handleStageKeyDown = (e) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e) => {
    if (!hasMultiple) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (!dragStartRef.current || !hasMultiple) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
      didDragRef.current = true;
      setDragOffsetPx(Math.max(-90, Math.min(90, dx * 0.45)));
    }
  };

  const finishDrag = (e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    dragStartRef.current = null;
    setDragOffsetPx(0);

    if (Math.abs(dx) >= 44) {
      didDragRef.current = true;
      if (dx < 0) goNext();
      else goPrev();
      setTimeout(() => {
        didDragRef.current = false;
      }, 80);
    } else {
      setTimeout(() => {
        didDragRef.current = false;
      }, 40);
    }
  };

  const activeHex = selectedProject.accentColor;
  const activeRgb = selectedProject.accentRgb;
  const activeAccentObj = getAuroraAccent(selectedProject);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip py-24 sm:py-32"
    >
      {/* Subtle section ambient matching Skills / Education */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[12%] h-96 w-96 rounded-full blur-[140px] transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, rgba(${activeRgb}, 0.11), transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Segmented Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-heading"
            eyebrow="03 / Spatial Showcase"
            title="Featured Projects"
            description="Explore security research, cloud storage, healthcare records, legal aid, and fitness engineering in an interactive 3D product gallery."
          />

          <div
            role="tablist"
            aria-label="Filter projects by ownership or research category"
            className="flex flex-wrap items-center gap-1 self-start rounded-2xl border border-white/12 bg-[#090C15]/80 p-1.5 backdrop-blur-md lg:shrink-0 lg:flex-nowrap lg:self-auto"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`relative whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                    isSelected ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-carousel-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      style={{
                        borderColor: `rgba(${activeRgb}, 0.35)`,
                        boxShadow: `0 0 20px -6px rgba(${activeRgb}, 0.45)`,
                      }}
                      className="absolute inset-0 rounded-xl border bg-[#111827]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category.label}</span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      ({categoryCounts[category.id] ?? 0})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Spatial Coverflow Carousel Stage */}
        <div className="mt-12">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured software projects 3D gallery"
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{ perspective: '1450px', touchAction: 'pan-y' }}
            className="relative mx-auto flex h-[280px] w-full items-center justify-center overflow-visible outline-none select-none sm:h-[360px] lg:h-[400px]"
          >
            <button
              type="button"
              onClick={goPrev}
              disabled={!hasMultiple}
              aria-label="Previous project"
              style={
                hasMultiple
                  ? {
                      borderColor: `rgba(${activeRgb}, 0.32)`,
                      boxShadow: `0 8px 24px -12px rgba(0, 0, 0, 0.8), 0 0 16px -8px rgba(${activeRgb}, 0.3)`,
                    }
                  : undefined
              }
              className={`absolute top-1/2 left-0 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-[#090C15]/85 text-[#F8FAFC] backdrop-blur-md transition-all duration-300 sm:left-2 lg:left-4 ${
                hasMultiple
                  ? 'hover:scale-105 hover:bg-[#111827]'
                  : 'cursor-not-allowed border-white/10 opacity-30'
              }`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={!hasMultiple}
              aria-label="Next project"
              style={
                hasMultiple
                  ? {
                      borderColor: `rgba(${activeRgb}, 0.32)`,
                      boxShadow: `0 8px 24px -12px rgba(0, 0, 0, 0.8), 0 0 16px -8px rgba(${activeRgb}, 0.3)`,
                    }
                  : undefined
              }
              className={`absolute top-1/2 right-0 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-[#090C15]/85 text-[#F8FAFC] backdrop-blur-md transition-all duration-300 sm:right-2 lg:right-4 ${
                hasMultiple
                  ? 'hover:scale-105 hover:bg-[#111827]'
                  : 'cursor-not-allowed border-white/10 opacity-30'
              }`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Identical-Base-Dimension 3D Cards */}
            {filteredProjects.map((project, index) => {
              const diff = getCircularOffset(index, safeIndex, total);
              const absDiff = Math.abs(diff);
              const isCenter = diff === 0;
              const isVisibleNeighbor = absDiff <= 2;

              const baseStepX = isMobileViewport ? 215 : 300;
              const translateX =
                diff === 0
                  ? dragOffsetPx
                  : diff * baseStepX +
                    (absDiff === 2 ? -Math.sign(diff) * (isMobileViewport ? 35 : 55) : 0) +
                    dragOffsetPx * 0.55;
              const translateZ = isCenter ? 36 : absDiff === 1 ? -95 : -210;
              const rotateY = isCenter ? 0 : diff * -26;
              const scale = isCenter ? 1 : absDiff === 1 ? 0.82 : 0.66;
              const opacity = !isVisibleNeighbor ? 0 : isCenter ? 1 : absDiff === 1 ? 0.82 : 0.42;
              const zIndex = isCenter ? 30 : absDiff === 1 ? 20 : 10;
              const cardAccent = getAuroraAccent(project);

              return (
                <motion.div
                  key={`${selectedCategory}-${project.id}`}
                  initial={false}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: shouldReduceMotion ? 0 : rotateY,
                    scale,
                    opacity,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }
                  }
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                    pointerEvents: isVisibleNeighbor ? 'auto' : 'none',
                  }}
                  className="absolute flex items-center justify-center"
                >
                  {isCenter ? (
                    <AuroraCard
                      role="button"
                      tabIndex={0}
                      aria-label={`${project.name} — Open case study`}
                      accent={cardAccent}
                      intensity="medium"
                      beam
                      tilt
                      interactive
                      onClick={() => {
                        if (!didDragRef.current) setActiveModalProject(project);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveModalProject(project);
                        }
                      }}
                      className="group aspect-[16/10] w-[82vw] max-w-[360px] cursor-pointer overflow-hidden !rounded-[1.5rem] sm:w-[460px] sm:max-w-none md:w-[520px] lg:w-[560px]"
                      contentClassName="h-full w-full"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[1.42rem]">
                        <ProjectCover
                          project={project}
                          className="h-full w-full"
                          isCenter
                        />

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                          <div>
                            <p
                              className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                              style={{ color: project.accentColor }}
                            >
                              {project.projectType}
                            </p>
                            <h3 className="mt-0.5 font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                              {project.name}
                            </h3>
                          </div>

                          <span
                            style={{
                              borderColor: `rgba(${project.accentRgb}, 0.42)`,
                              backgroundColor: `rgba(${project.accentRgb}, 0.14)`,
                              color: project.accentColor,
                            }}
                            className="hidden items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md sm:inline-flex"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </AuroraCard>
                  ) : (
                    <div
                      role="button"
                      tabIndex={isVisibleNeighbor ? 0 : -1}
                      aria-label={`Select ${project.name}`}
                      onClick={() => {
                        if (!didDragRef.current) setActiveIndex(index);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIndex(index);
                        }
                      }}
                      style={{
                        border: `1px solid rgba(${project.accentRgb}, 0.22)`,
                        boxShadow: '0 18px 40px -22px rgba(0, 0, 0, 0.8)',
                      }}
                      className="group relative aspect-[16/10] w-[82vw] max-w-[360px] cursor-pointer overflow-hidden rounded-[1.5rem] bg-[#0B101B] sm:w-[460px] sm:max-w-none md:w-[520px] lg:w-[560px]"
                    >
                      <ProjectCover
                        project={project}
                        className="h-full w-full"
                        isCenter={false}
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <p
                          className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                          style={{ color: project.accentColor }}
                        >
                          {project.projectType}
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                          {project.name}
                        </h3>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Synchronized Pagination Dots & Interactive Lower Selector Cards */}
          <div className="mt-7 flex flex-col items-center gap-5">
            {hasMultiple && (
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Project slide indicators"
              >
                {filteredProjects.map((project, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={`dot-${project.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Show ${project.name}`}
                      onClick={() => setActiveIndex(idx)}
                      style={{
                        backgroundColor: isCurrent
                          ? activeHex
                          : 'rgba(148, 163, 184, 0.28)',
                        boxShadow: isCurrent
                          ? `0 0 12px rgba(${activeRgb}, 0.55)`
                          : 'none',
                      }}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isCurrent ? 'w-8' : 'w-2.5 hover:bg-slate-400/60'
                      }`}
                    />
                  );
                })}
              </div>
            )}

            <div
              className={`grid w-full gap-3 ${
                total >= 5
                  ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                  : total === 2
                    ? 'mx-auto max-w-xl grid-cols-1 sm:grid-cols-2'
                    : 'mx-auto max-w-xs grid-cols-1'
              }`}
            >
              {filteredProjects.map((project, idx) => (
                <ProjectSelectorCard
                  key={`sel-card-${project.id}`}
                  project={project}
                  isSelected={idx === safeIndex}
                  onSelect={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Lower Selected Project Information Container — Reuses exact Skills AuroraCard implementation */}
        <AuroraCard
          accent={activeAccentObj}
          intensity="medium"
          beam
          tilt={false}
          className="mt-10 min-h-[345px] p-6 sm:p-8 lg:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProject.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 lg:grid-cols-12 lg:items-start"
            >
              {/* Left Column: Core Overview & CTA Buttons */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors duration-300"
                    style={{
                      borderColor: `rgba(${activeRgb}, 0.38)`,
                      backgroundColor: `rgba(${activeRgb}, 0.12)`,
                      color: activeHex,
                    }}
                  >
                    {selectedProject.projectType}
                  </span>
                  {selectedProject.ownership &&
                    selectedProject.ownership !== selectedProject.projectType && (
                      <span className="rounded-full border border-slate-400/20 bg-[#111827]/80 px-3 py-1 font-mono text-xs text-[#E2E8F0]">
                        {selectedProject.ownership}
                      </span>
                    )}
                  {selectedProject.status && (
                    <span className="rounded-full border border-slate-400/20 bg-[#111827]/70 px-3 py-1 font-mono text-xs text-[#94A3B8]">
                      {selectedProject.status}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  {selectedProject.name}
                </h3>
                <p
                  className="mt-1 text-base font-medium transition-colors duration-300"
                  style={{ color: activeHex }}
                >
                  {selectedProject.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {selectedProject.description}
                </p>

                {selectedProject.scopeNote && (
                  <p
                    className="mt-3 rounded-xl border bg-[#111827]/55 px-4 py-3 text-xs leading-relaxed text-[#94A3B8] transition-colors duration-300 sm:text-sm"
                    style={{ borderColor: `rgba(${activeRgb}, 0.2)` }}
                  >
                    {selectedProject.scopeNote}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticWrap strength={0.16}>
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(selectedProject)}
                      style={{
                        borderColor: `rgba(${activeRgb}, 0.45)`,
                        backgroundColor: `rgba(${activeRgb}, 0.14)`,
                        color: '#F8FAFC',
                        boxShadow: `0 0 20px -10px rgba(${activeRgb}, 0.45)`,
                      }}
                      className="group/btn inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors duration-300"
                    >
                      <ShieldCheck
                        className="h-4 w-4"
                        style={{ color: activeHex }}
                        aria-hidden="true"
                      />
                      <span>View Case Study</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        style={{ color: activeHex }}
                        aria-hidden="true"
                      />
                    </button>
                  </MagneticWrap>

                  {selectedProject.githubUrl && (
                    <MagneticWrap strength={0.14}>
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ borderColor: `rgba(${activeRgb}, 0.24)` }}
                        className="inline-flex items-center gap-2 rounded-xl border bg-[#05060C]/65 px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-200 hover:bg-[#111827]/85 hover:text-[#F8FAFC]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    </MagneticWrap>
                  )}

                  {selectedProject.liveUrl && (
                    <MagneticWrap strength={0.18}>
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: activeHex,
                          boxShadow: `0 0 22px -8px rgba(${activeRgb}, 0.55)`,
                        }}
                        className="group/live inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#05060C] transition-[transform,background-color] duration-200 hover:-translate-y-0.5"
                      >
                        <span>Live Demo</span>
                        <ExternalLink
                          className="h-4 w-4 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </MagneticWrap>
                  )}
                </div>
              </div>

              {/* Right Column: Implemented Features & Tech Stack Badges */}
              <div className="space-y-6 lg:col-span-5">
                {selectedProject.features.length > 0 && (
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                      Implemented Features
                    </h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                      {selectedProject.features.slice(0, 6).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs text-[#F8FAFC] sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeHex }}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.technologies.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                      <Layers
                        className="h-3.5 w-3.5"
                        style={{ color: activeHex }}
                        aria-hidden="true"
                      />
                      <span>Technology Stack</span>
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            borderColor: `rgba(${activeRgb}, 0.28)`,
                            backgroundColor: `rgba(${activeRgb}, 0.08)`,
                          }}
                          className="rounded-lg border px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.features.length === 0 &&
                  selectedProject.technologies.length === 0 && (
                    <div
                      style={{ borderColor: `rgba(${activeRgb}, 0.22)` }}
                      className="rounded-2xl border bg-[#111827]/55 p-5"
                    >
                      <p
                        className="font-mono text-xs uppercase tracking-[0.16em]"
                        style={{ color: activeHex }}
                      >
                        Verification Status
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        Collaborative group scope and verified GitHub source repository linked. Detailed stack and module breakdown will be expanded once finalized with the team.
                      </p>
                    </div>
                  )}
              </div>
            </motion.div>
          </AnimatePresence>
        </AuroraCard>
      </div>

      {/* Lazy-Loaded Product Case Study Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <Suspense fallback={null}>
            <ProjectModal
              key={activeModalProject.id}
              project={activeModalProject}
              onClose={() => setActiveModalProject(null)}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
}
