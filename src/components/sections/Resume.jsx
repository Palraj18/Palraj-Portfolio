import React, { Suspense, lazy, useState } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { AuroraCard } from '../ui/AuroraCard';
import { RevealBlock } from '../motion/MotionPrimitives';

const DocumentViewerModal = lazy(() =>
  import('../ui/DocumentViewerModal').then((m) => ({ default: m.DocumentViewerModal }))
);

export function Resume() {
  const [viewerOpen, setViewerOpen] = useState(false);

  const resumeDoc = viewerOpen
    ? {
        badge: 'Curriculum Vitae',
        title: `${profile.name} — Resume`,
        subtitle: `${profile.role} • ${profile.educationSummary}`,
        imageUrl: '/images/resume/resume-preview.webp',
        imageAlt: 'Palraj Thevar Resume Preview',
        width: 1309,
        height: 1855,
        maxWidth: 780,
        pdfUrl: profile.resumePath,
        pdfFileName: profile.resumeFileName,
        openPdfLabel: 'Open PDF in New Tab',
        downloadLabel: 'Download Resume',
      }
    : null;

  return (
    <section id="resume" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Curriculum Vitae"
          title="Resume"
          description="View my resume on demand or download the original PDF document directly."
          accentColor="#3B82F6"
        />

        <RevealBlock>
          <AuroraCard accent="blue" intensity="vivid" className="p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/12 text-[#22D3EE]">
                  <FileText className="h-7 w-7" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#22D3EE]">
                    {profile.role}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    MCA candidate at SIES College of Management Studies focused on full-stack MERN development, RESTful APIs, databases, and software security.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#05060C] shadow-[0_0_28px_-6px_rgba(34,211,238,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <a
                  href={profile.resumePath}
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#05060C]/80 px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/60"
                >
                  <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </AuroraCard>
        </RevealBlock>
      </div>

      {/* Lazy-Loaded On-Demand Resume Modal */}
      {resumeDoc && (
        <Suspense fallback={null}>
          <DocumentViewerModal doc={resumeDoc} onClose={() => setViewerOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
