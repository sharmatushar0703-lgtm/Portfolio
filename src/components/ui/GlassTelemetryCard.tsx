import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Activity, Database, CheckCircle2, Sparkles } from 'lucide-react';
import { Card3D } from './Card3D';

const PIPELINE_STEPS = [
  { label: 'RAW DATA', icon: Database },
  { label: 'CLEANSE', icon: Activity },
  { label: 'VALIDATE', icon: CheckCircle2 },
  { label: 'INSIGHTS', icon: Sparkles },
];

const ABSTRACT_BARS = [34, 52, 41, 68, 56, 78, 62, 86, 72, 92, 65, 81];

export function GlassTelemetryCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Card3D
      glowColor="rgba(6, 182, 212, 0.28)"
      maxTilt={9}
      className="!p-4 sm:!p-5 border-cyan-500/25 bg-slate-950/75 backdrop-blur-2xl"
    >
      <div className="space-y-4">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800/80">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              {!prefersReducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-widest text-cyan-300 truncate">
              CRM / MIS Signal Architecture
            </span>
          </div>
          <span className="text-[9px] font-mono text-slate-400 px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-800 shrink-0">
            CONCEPT VIEW
          </span>
        </div>

        {/* Abstract Animated Sparkline Canvas */}
        <div className="rounded-xl bg-slate-900/60 border border-slate-800/80 p-3 relative overflow-hidden">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 mb-2">
            <span>DATA STREAM HARMONICS</span>
            <span className="text-cyan-400/80">● SYNCED</span>
          </div>

          <svg
            viewBox="0 0 360 88"
            className="w-full h-16 sm:h-20 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sparkFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="sparkLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0e7490" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
            </defs>

            {/* Subtle horizontal reference rules */}
            {[22, 44, 66].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke="rgba(148,163,184,0.12)"
                strokeDasharray="4 4"
              />
            ))}

            {/* Abstract filled wave */}
            <motion.path
              d="M0 68 C 35 64, 55 44, 92 48 C 128 52, 146 28, 184 36 C 222 44, 245 20, 286 24 C 318 28, 336 14, 360 16 L 360 88 L 0 88 Z"
              fill="url(#sparkFill)"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.45 }}
              animate={prefersReducedMotion ? undefined : { opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Primary glowing line */}
            <motion.path
              d="M0 68 C 35 64, 55 44, 92 48 C 128 52, 146 28, 184 36 C 222 44, 245 20, 286 24 C 318 28, 336 14, 360 16"
              fill="none"
              stroke="url(#sparkLine)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={prefersReducedMotion ? undefined : { pathLength: 0.25 }}
              animate={prefersReducedMotion ? undefined : { pathLength: 1 }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            />

            {/* Secondary dashed flow curve */}
            <path
              d="M0 74 C 45 58, 72 62, 114 42 C 158 24, 195 54, 238 38 C 282 22, 315 36, 360 28"
              fill="none"
              stroke="rgba(56, 189, 248, 0.42)"
              strokeWidth="1.25"
              className="pipeline-flow-line"
            />
          </svg>

          {/* Abstract rhythm bars (visual texture only, no numbers) */}
          <div className="grid grid-cols-12 gap-1 items-end h-7 mt-2">
            {ABSTRACT_BARS.map((height, idx) => (
              <motion.span
                key={idx}
                className="rounded-t-xs bg-gradient-to-t from-cyan-600/35 to-cyan-300/75 block"
                style={{ height: `${height}%` }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scaleY: [0.65, 1.05, 0.72],
                        opacity: [0.45, 0.95, 0.55],
                      }
                }
                transition={{
                  duration: 2.6 + (idx % 4) * 0.45,
                  repeat: Infinity,
                  delay: idx * 0.12,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </div>

        {/* Conceptual Pipeline Indicator */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 uppercase tracking-wider">
            <span>Processing Pipeline</span>
            <span className="text-slate-400">CRM • MIS • EXEC</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-1.5 relative">
            {PIPELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="relative flex items-center">
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { borderColor: 'rgba(51,65,85,0.8)' }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            borderColor: [
                              'rgba(51,65,85,0.75)',
                              'rgba(6,182,212,0.7)',
                              'rgba(51,65,85,0.75)',
                            ],
                            backgroundColor: [
                              'rgba(15,23,42,0.7)',
                              'rgba(6,182,212,0.12)',
                              'rgba(15,23,42,0.7)',
                            ],
                          }
                    }
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      delay: idx * 0.75,
                      ease: 'easeInOut',
                    }}
                    className="w-full rounded-lg border px-1.5 py-2 flex flex-col items-center justify-center gap-1 text-center"
                  >
                    <Icon className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span className="text-[8.5px] font-mono font-semibold text-slate-200 tracking-wide leading-tight">
                      {step.label}
                    </span>
                  </motion.div>

                  {idx < PIPELINE_STEPS.length - 1 && (
                    <ArrowRight className="hidden sm:block h-2.5 w-2.5 text-cyan-500/60 absolute -right-[7px] z-10 pointer-events-none" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Card3D>
  );
}
