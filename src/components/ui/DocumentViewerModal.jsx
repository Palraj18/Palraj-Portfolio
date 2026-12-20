import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Download,
  ExternalLink,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

/**
 * Shared on-demand accessible document viewer modal.
 * Mounted lazily only when the user opens a certificate or resume preview.
 */
export function DocumentViewerModal({ doc, onClose }) {
  const [zoom, setZoom] = useState(1);
  const closeButtonRef = useRef(null);
  const viewportRef = useRef(null);
  const previousFocusRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setZoom(1);
    previousFocusRef.current = document.activeElement;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onWheel = (e) => {
      const vp = viewportRef.current;
      if (!vp || !vp.contains(e.target)) {
        e.preventDefault();
        return;
      }
      const canScrollVert = vp.scrollHeight > vp.clientHeight;
      const canScrollHoriz = vp.scrollWidth > vp.clientWidth;
      if (!canScrollVert && !canScrollHoriz) {
        e.preventDefault();
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
      } else if (e.key === '0') {
        setZoom(1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex flex-col overscroll-contain bg-[#05060C]/92 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="document-viewer-title"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#090C15]/95 px-4 py-3.5 sm:px-6">
        <div className="min-w-0">
          {(doc.badge || doc.meta) && (
            <div className="flex flex-wrap items-center gap-2">
              {doc.badge && (
                <span className="rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#22D3EE]">
                  {doc.badge}
                </span>
              )}
              {doc.meta && (
                <span className="font-mono text-xs text-emerald-400">{doc.meta}</span>
              )}
            </div>
          )}
          <h3
            id="document-viewer-title"
            className="mt-1 truncate font-display text-base font-bold text-[#F8FAFC] sm:text-xl"
          >
            {doc.title}
          </h3>
          {doc.subtitle && (
            <p className="truncate font-mono text-xs text-[#94A3B8]">{doc.subtitle}</p>
          )}
        </div>

        {/* Zoom + PDF + Close Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl border border-white/15 bg-[#111827] p-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="rounded-lg p-1.5 text-[#F8FAFC] transition-colors hover:bg-white/10 disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[3.1rem] text-center font-mono text-xs text-[#F8FAFC]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
              disabled={zoom >= 2}
              aria-label="Zoom in"
              className="rounded-lg p-1.5 text-[#F8FAFC] transition-colors hover:bg-white/10 disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              disabled={zoom === 1}
              aria-label="Reset zoom"
              title="Reset zoom"
              className="rounded-lg p-1.5 text-[#94A3B8] transition-colors hover:bg-white/10 hover:text-[#F8FAFC] disabled:opacity-35"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {doc.pdfUrl && (
            <>
              <a
                href={doc.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 sm:text-sm"
              >
                <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>{doc.openPdfLabel || 'Open Original PDF'}</span>
              </a>

              <a
                href={doc.pdfUrl}
                download={doc.pdfFileName}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#22D3EE] px-3.5 py-2 text-xs font-semibold text-[#05060C] transition-colors hover:bg-[#38BDF8] sm:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{doc.downloadLabel || 'Download PDF'}</span>
              </a>
            </>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#111827] text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Document Viewport */}
      <div
        ref={viewportRef}
        className="flex-1 overflow-auto overscroll-contain p-4 sm:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex min-h-full items-center justify-center"
        >
          <div
            style={{
              width: `${zoom * 100}%`,
              maxWidth: `${zoom * (doc.maxWidth || 960)}px`,
            }}
            className="overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] transition-[width] duration-200"
          >
            <img
              src={doc.imageUrl}
              alt={doc.imageAlt || doc.title}
              width={doc.width}
              height={doc.height}
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
