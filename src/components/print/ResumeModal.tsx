import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { PrintResume } from './PrintResume';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload?: () => void;
}

const PDF_URL = '/Tushar_Sharma_CV.pdf';

export function ResumeModal({ isOpen, onClose, onDownload }: ResumeModalProps) {
  const [activePage, setActivePage] = useState<'all' | 1 | 2>('all');
  const [zoom, setZoom] = useState<number>(100);
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      setZoom(100);
      setActivePage('all');
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleSelectPage = (page: 'all' | 1 | 2) => {
    setActivePage(page);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
      return;
    }
    const link = document.createElement('a');
    link.href = PDF_URL;
    link.download = 'Tushar_Sharma_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-1.5 sm:p-4 screen-only"
          role="dialog"
          aria-modal="true"
          aria-label="Tushar Sharma CV Preview"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-0"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: 'spring', duration: 0.32, bounce: 0.12 }}
            className="relative w-full max-w-5xl h-[96dvh] sm:h-[92dvh] mx-auto bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10"
          >
            {/* Top Control Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3 sm:px-5 py-2.5 sm:py-3 bg-slate-900/95 border-b border-slate-800 backdrop-blur-md z-20">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-sky-400 text-slate-950 flex items-center justify-center font-black text-xs shadow-md shrink-0">
                    CV
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-tight truncate">
                        Tushar_Sharma_CV.pdf
                      </h2>
                      <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Original PDF</span>
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono hidden sm:block truncate">
                      2 Pages • One-Click Direct PDF Download
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="sm:hidden p-1.5 rounded-lg text-slate-300 hover:text-white bg-slate-800/90 border border-slate-700/60 transition-colors cursor-pointer shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                {/* Page Switcher */}
                <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-[11px] sm:text-xs shrink-0">
                  {(['all', 1, 2] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handleSelectPage(p)}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        activePage === p
                          ? 'bg-cyan-500 text-slate-950 font-bold shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {p === 'all' ? 'All' : `P${p}`}
                    </button>
                  ))}
                </div>

                {/* Zoom Controls (visible on Tablet/Laptop/Desktop) */}
                <div className="hidden md:flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700 text-xs text-slate-300 shrink-0">
                  <button
                    type="button"
                    onClick={() => setZoom((prev) => Math.max(70, prev - 10))}
                    className="p-1 hover:text-white transition-colors cursor-pointer"
                    title="Zoom Out"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[11px] w-10 text-center font-bold text-cyan-400">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((prev) => Math.min(130, prev + 10))}
                    className="p-1 hover:text-white transition-colors cursor-pointer"
                    title="Zoom In"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(100)}
                    className="p-1 hover:text-cyan-400 text-slate-400 transition-colors cursor-pointer"
                    title="Reset Zoom"
                    aria-label="Reset zoom"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                </div>

                {/* Open Original PDF in new tab */}
                <a
                  href={PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors shrink-0"
                  title="Open Original PDF"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden xs:inline">Open</span>
                </a>

                {/* Direct PDF Download */}
                <a
                  href={PDF_URL}
                  download="Tushar_Sharma_CV.pdf"
                  onClick={(e) => {
                    if (onDownload) {
                      e.preventDefault();
                      handleDownload();
                    }
                  }}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0"
                  title="Download Tushar_Sharma_CV.pdf"
                >
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Download PDF</span>
                </a>

                {/* Close Button (Desktop) */}
                <button
                  type="button"
                  onClick={onClose}
                  className="hidden sm:flex p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 bg-slate-800/80 border border-slate-700/60 transition-colors cursor-pointer shrink-0"
                  aria-label="Close modal"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>

            {/* Sub-Header Notice */}
            <div className="bg-slate-950/70 border-b border-slate-800/80 px-3 sm:px-5 py-1.5 flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] text-slate-400">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="sm:hidden">Exact 2-page PDF • Instant download</span>
                <span className="hidden sm:inline">
                  Exact original <strong className="text-slate-200">Tushar_Sharma_CV.pdf</strong> • Click <strong>Download PDF</strong> to save instantly
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors font-medium cursor-pointer shrink-0"
              >
                <Share2 className="w-3 h-3" />
                <span>{copied ? 'Copied!' : 'Share'}</span>
              </button>
            </div>

            {/* Scrollable Preview Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-950/65 p-2 sm:p-5 md:p-6"
            >
              <div
                style={
                  zoom !== 100
                    ? {
                        transform: `scale(${zoom / 100})`,
                        transformOrigin: 'top center',
                        transition: 'transform 0.15s ease-out',
                      }
                    : undefined
                }
                className="w-full flex flex-col items-center gap-4 sm:gap-6 py-1 sm:py-2"
              >
                {(activePage === 'all' || activePage === 1) && (
                  <div className="bg-white text-slate-900 rounded-md sm:rounded-sm shadow-2xl w-full max-w-[210mm] border border-slate-300 overflow-hidden">
                    <div className="p-4 sm:p-7 md:p-9">
                      <PrintResume mode="preview" pageNumber={1} />
                    </div>
                  </div>
                )}

                {(activePage === 'all' || activePage === 2) && (
                  <div className="bg-white text-slate-900 rounded-md sm:rounded-sm shadow-2xl w-full max-w-[210mm] border border-slate-300 overflow-hidden">
                    <div className="p-4 sm:p-7 md:p-9">
                      <PrintResume mode="preview" pageNumber={2} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Bar */}
            <div className="px-3 sm:px-5 py-2.5 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400">
              <span className="font-mono sm:hidden">{PERSONAL_INFO.name}</span>
              <span className="font-mono hidden sm:inline truncate">
                {PERSONAL_INFO.name} • {PERSONAL_INFO.location}
              </span>
              <a
                href={PDF_URL}
                download="Tushar_Sharma_CV.pdf"
                onClick={(e) => {
                  if (onDownload) {
                    e.preventDefault();
                    handleDownload();
                  }
                }}
                className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Original PDF</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
