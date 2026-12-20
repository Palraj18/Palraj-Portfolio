import React, { Suspense, lazy, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  Eye,
  GraduationCap,
  MapPin,
  School,
} from 'lucide-react';
import { education } from '../../data/education';
import { SectionHeading } from '../ui/SectionHeading';
import { AuroraCard } from '../ui/AuroraCard';
import { RevealBlock } from '../motion/MotionPrimitives';

const DocumentViewerModal = lazy(() =>
  import('../ui/DocumentViewerModal').then((m) => ({ default: m.DocumentViewerModal }))
);

function SemesterAccordionItem({ semester, isOpen, onToggle, onViewGradeCard }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#05060C]/70">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`panel-${semester.id}`}
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03] sm:px-5"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-sm font-bold text-[#F8FAFC] sm:text-base">
            {semester.title}
          </span>
          <span className="text-[#94A3B8]">&mdash;</span>
          <span className="rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#22D3EE]">
            {semester.badge}
          </span>
        </div>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          className="text-[#94A3B8]"
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`panel-${semester.id}`}
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/10 px-4 py-4 sm:px-5">
              <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                <div>
                  <span className="block text-[#94A3B8]">SGPA</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-[#22D3EE]">
                    {semester.sgpa}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Percentage</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-[#F8FAFC]">
                    {semester.percentage}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Grade</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-[#F8FAFC]">
                    {semester.grade}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Credits Earned</span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-[#F8FAFC]">
                    {semester.creditsEarned} ({semester.gradePoints} pts)
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Examination</span>
                  <span className="mt-0.5 block font-medium text-[#F8FAFC]">
                    {semester.examination} ({semester.examinationHeld})
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Result</span>
                  <span className="mt-0.5 block font-mono font-semibold text-emerald-400">
                    {semester.result}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Result Declared</span>
                  <span className="mt-0.5 block font-medium text-[#F8FAFC]">
                    {semester.resultDeclared}
                  </span>
                </div>
                {semester.totalMarks && (
                  <div>
                    <span className="block text-[#94A3B8]">Total Marks</span>
                    <span className="mt-0.5 block font-mono font-semibold text-[#F8FAFC]">
                      {semester.totalMarks}
                    </span>
                  </div>
                )}
              </div>

              {semester.gradeCardImage && (
                <div className="mt-4 border-t border-white/10 pt-3">
                  <button
                    type="button"
                    onClick={() => onViewGradeCard(semester)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/12 px-3.5 py-1.5 text-xs font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Grade Card</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Education() {
  const shouldReduceMotion = useReducedMotion();
  const [openSemesters, setOpenSemesters] = useState({});
  const [gradeCardDoc, setGradeCardDoc] = useState(null);

  const mca = education.find((e) => e.id === 'mca');
  const bsc = education.find((e) => e.id === 'bsc-it');
  const schoolItems = education.filter((e) => e.tier === 'compact');

  const toggleSemester = (semId) => {
    setOpenSemesters((prev) => ({ ...prev, [semId]: !prev[semId] }));
  };

  const handleViewGradeCard = (semester) => {
    if (!semester.gradeCardImage) return;
    setGradeCardDoc({
      badge: 'Academic Record',
      title: `MCA ${semester.title} Grade Card`,
      subtitle: `${semester.examination} • ${semester.sgpa}`,
      imageUrl: semester.gradeCardImage,
      imageAlt: `MCA ${semester.title} grade card`,
      pdfUrl: semester.gradeCardPdfUrl,
      pdfFileName: `MCA-${semester.title.replace(/\s+/g, '-')}.pdf`,
    });
  };

  return (
    <section id="education" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Academic Journey"
          title="Education"
          description="Four academic milestones from foundational schooling to postgraduate computer applications."
          accentColor="#C4B5FD"
        />

        <div className="relative ml-2 pl-6 sm:ml-6 sm:pl-12">
          {/* Illuminated vertical spine */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-3 bottom-3 left-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]/45"
          />

          <div className="space-y-6">
            {/* Milestone 1: MCA (Greatest Visual Prominence) */}
            {mca && (
              <RevealBlock className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-8 -left-[33px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#22D3EE] bg-[#05060C] shadow-[0_0_16px_rgba(34,211,238,0.75)] sm:-left-[57px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
                </div>

                <AuroraCard
                  as="article"
                  accent="cyan"
                  intensity="vivid"
                  className="p-6 sm:p-8 lg:p-9"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#22D3EE]/40 bg-[#22D3EE]/14 text-[#22D3EE]">
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                          {mca.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#22D3EE] sm:text-lg">
                          {mca.institution}
                        </p>
                        <p className="mt-0.5 text-sm text-[#94A3B8]">
                          {mca.university}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05060C]/75 px-3.5 py-1.5 font-mono text-xs text-[#F8FAFC]">
                        <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>{mca.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{mca.status}</span>
                      </span>
                    </div>
                  </div>

                  {/* Three Compact Academic Stat Panels */}
                  <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
                    {mca.cumulativeStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-[#22D3EE]/25 bg-[#05060C]/75 p-4"
                      >
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                          {stat.label}
                        </span>
                        <span className="mt-1.5 block font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Clear Cumulative Note + Verified Totals */}
                  <div className="mt-4 flex flex-col justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#05060C]/55 px-4 py-3 text-xs text-[#94A3B8] lg:flex-row lg:items-center">
                    <span>{mca.cumulativeNote}</span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[#F8FAFC]/90">
                      {mca.cumulativeDetails.map((d) => (
                        <span key={d.label}>
                          <span className="text-[#94A3B8]">{d.label}:</span> {d.value}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Semester I & II Accordions (Collapsed by default) */}
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {mca.semesters.map((semester) => (
                      <SemesterAccordionItem
                        key={semester.id}
                        semester={semester}
                        isOpen={Boolean(openSemesters[semester.id])}
                        onToggle={() => toggleSemester(semester.id)}
                        onViewGradeCard={handleViewGradeCard}
                      />
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      <span>{mca.location}</span>
                    </span>
                    <span>Expected Graduation: {mca.expectedGraduation}</span>
                  </div>
                </AuroraCard>
              </RevealBlock>
            )}

            {/* Milestone 2: B.Sc. Information Technology (Prominent) */}
            {bsc && (
              <RevealBlock delay={0.06} className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-7 -left-[33px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#8B5CF6] bg-[#05060C] shadow-[0_0_14px_rgba(139,92,246,0.65)] sm:-left-[57px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#C4B5FD]" />
                </div>

                <AuroraCard
                  as="article"
                  accent="violet"
                  intensity="medium"
                  className="p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/14 text-[#C4B5FD]">
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                          {bsc.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#C4B5FD]">
                          {bsc.institution}
                        </p>
                        <p className="mt-0.5 text-sm text-[#94A3B8]">
                          {bsc.university}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#C4B5FD]">
                        {bsc.percentage}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05060C]/75 px-3 py-1 font-mono text-xs text-[#F8FAFC]">
                        <Calendar className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
                        <span>{bsc.period}</span>
                      </span>
                      <span className="rounded-full border border-white/15 bg-[#05060C]/75 px-3 py-1 font-mono text-xs text-[#94A3B8]">
                        {bsc.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                    <MapPin className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
                    <span>{bsc.location}</span>
                  </div>
                </AuroraCard>
              </RevealBlock>
            )}

            {/* Milestones 3 & 4: HSC & SSC (Compact) */}
            {schoolItems.length > 0 && (
              <RevealBlock delay={0.1} className="relative">
                <div
                  aria-hidden="true"
                  className="absolute top-7 -left-[33px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#3B82F6] bg-[#05060C] shadow-[0_0_12px_rgba(59,130,246,0.55)] sm:-left-[57px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {schoolItems.map((item) => (
                    <AuroraCard
                      key={item.id}
                      as="article"
                      accent="blue"
                      intensity="subtle"
                      className="h-full p-5 sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#3B82F6]">
                            <School className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                              {item.degree}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-[#22D3EE]">
                              {item.institution}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-3 py-1 font-mono text-xs font-semibold text-[#F8FAFC]">
                          {item.percentage}
                        </span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                        {item.board}
                        {item.stream ? ` • ${item.stream}` : ''}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94A3B8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                          <span>{item.period}</span>
                        </span>
                        <span>{item.status}</span>
                      </div>
                    </AuroraCard>
                  ))}
                </div>
              </RevealBlock>
            )}
          </div>
        </div>
      </div>

      {/* Optional On-Demand Grade Card Viewer (only if approved redacted images are added later) */}
      {gradeCardDoc && (
        <Suspense fallback={null}>
          <DocumentViewerModal doc={gradeCardDoc} onClose={() => setGradeCardDoc(null)} />
        </Suspense>
      )}
    </section>
  );
}
