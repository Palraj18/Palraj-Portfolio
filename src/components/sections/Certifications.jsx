import React, { Suspense, lazy, useState } from 'react';
import { Award, Calendar, Clock, Eye } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { SectionHeading } from '../ui/SectionHeading';
import { AuroraCard, AURORA_ACCENTS } from '../ui/AuroraCard';
import { StaggerContainer, StaggerItem } from '../motion/MotionPrimitives';

const DocumentViewerModal = lazy(() =>
  import('../ui/DocumentViewerModal').then((m) => ({ default: m.DocumentViewerModal }))
);

export function Certifications() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  const openCertificateModal = (cert) => {
    setSelectedDoc({
      badge: cert.badge,
      meta: `Score: ${cert.score}`,
      title: `${cert.title} — ${cert.issuer}`,
      subtitle: `${cert.duration} • ${cert.period}`,
      imageUrl: cert.certificateImage,
      imageAlt: `${cert.badge} certificate for ${cert.title} from ${cert.issuer}`,
      width: cert.imageWidth,
      height: cert.imageHeight,
      maxWidth: 960,
      pdfUrl: cert.pdfUrl,
      pdfFileName: cert.pdfFileName,
      openPdfLabel: 'Open Original PDF',
      downloadLabel: 'Download Certificate',
    });
  };

  return (
    <section id="certifications" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Verified Credentials"
          title="Certifications"
          description="NPTEL Elite certifications issued by IIT Kharagpur. Select a card to inspect or download the original certificate."
          accentColor="#22D3EE"
        />

        <StaggerContainer className="grid gap-7 md:grid-cols-2">
          {certifications.map((cert) => {
            const accent = cert.accent || 'cyan';
            const palette = AURORA_ACCENTS[accent] || AURORA_ACCENTS.cyan;

            return (
              <StaggerItem key={cert.id} className="h-full min-w-0">
                <AuroraCard
                  as="article"
                  accent={accent}
                  intensity="vivid"
                  className="flex h-full flex-col justify-between p-7 sm:p-9"
                  contentClassName="flex h-full flex-col justify-between"
                >
                  <div>
                    {/* Top Award & Score Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                          style={{
                            borderColor: `rgba(${palette.rgb}, 0.4)`,
                            backgroundColor: `rgba(${palette.rgb}, 0.14)`,
                            color: palette.hex,
                          }}
                        >
                          <Award className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span
                          className="rounded-full border px-3.5 py-1 font-mono text-xs font-semibold tracking-wide"
                          style={{
                            borderColor: `rgba(${palette.rgb}, 0.4)`,
                            backgroundColor: `rgba(${palette.rgb}, 0.12)`,
                            color: palette.hex,
                          }}
                        >
                          {cert.badge}
                        </span>
                      </div>

                      <span className="rounded-full border border-emerald-400/35 bg-emerald-400/12 px-4 py-1.5 font-mono text-sm font-semibold text-emerald-400">
                        Score: {cert.score}
                      </span>
                    </div>

                    {/* Course Title & Institution */}
                    <h3 className="mt-6 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-base font-medium" style={{ color: palette.hex }}>
                      {cert.issuer}
                    </p>

                    {/* Duration & Completion Period */}
                    <div className="mt-5 flex flex-wrap gap-3 text-xs text-[#94A3B8] sm:text-sm">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#05060C]/70 px-3.5 py-2">
                        <Clock className="h-4 w-4" style={{ color: palette.hex }} aria-hidden="true" />
                        <span>{cert.duration}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#05060C]/70 px-3.5 py-2">
                        <Calendar className="h-4 w-4" style={{ color: palette.hex }} aria-hidden="true" />
                        <span>{cert.period}</span>
                      </span>
                    </div>
                  </div>

                  {/* On-Demand Certificate Viewer Trigger */}
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => openCertificateModal(cert)}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#05060C] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110"
                      style={{
                        backgroundColor: palette.hex,
                        boxShadow: `0 10px 28px -8px rgba(${palette.rgb}, 0.55)`,
                      }}
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </AuroraCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Lazy-Loaded On-Demand Certificate Modal */}
      {selectedDoc && (
        <Suspense fallback={null}>
          <DocumentViewerModal doc={selectedDoc} onClose={() => setSelectedDoc(null)} />
        </Suspense>
      )}
    </section>
  );
}
