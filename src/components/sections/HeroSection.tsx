import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Linkedin,
  Github,
  Sparkles,
  X,
} from 'lucide-react';
import { PERSONAL_INFO, TARGET_ROLES, type TargetRole } from '@/data/portfolioData';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { TextDecode } from '@/components/ui/TextDecode';
import { GlassTelemetryCard } from '@/components/ui/GlassTelemetryCard';
import { KpiStrip } from '@/components/ui/KpiStrip';

const DataNetworkCanvas = lazy(() => import('@/components/canvas/DataNetworkCanvas'));

interface HeroSectionProps {
  onOpenResume?: () => void;
  selectedRole: TargetRole | null;
  onSelectRole: (role: TargetRole | null) => void;
}

export function HeroSection({ onOpenResume, selectedRole, onSelectRole }: HeroSectionProps) {
  const handleOpenResume = () => {
    if (onOpenResume) {
      onOpenResume();
    } else {
      window.print();
    }
  };

  const handleToggleRole = (role: TargetRole) => {
    onSelectRole(selectedRole === role ? null : role);
  };

  return (
    <section
      id="about"
      className="pt-20 sm:pt-24 lg:pt-24 pb-12 sm:pb-18 relative overflow-x-clip w-full"
    >
      {/* Lightweight radial glow (no blur() filter!) */}
      <div
        className="absolute top-0 right-0 w-[620px] h-[520px] pointer-events-none"
        style={{ background: 'radial-gradient(circle at 65% 30%, rgba(6, 182, 212, 0.14), transparent 68%)' }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Identity, Headline, Summary, Role Pills, CTAs */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-4.5 text-left">
            {/* Eyebrow Text Decode Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono tracking-wider uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <TextDecode text="// VADODARA, GUJARAT, INDIA" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Open to Opportunities</span>
              </span>
            </motion.div>

            {/* Name + Headline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="space-y-2.5"
            >
              <h1 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.06]">
                <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
              <p className="text-base sm:text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                {PERSONAL_INFO.headline}
              </p>
            </motion.div>

            {/* Executive Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-sm sm:text-[15.5px] md:text-base text-slate-300 leading-relaxed max-w-3xl"
            >
              {PERSONAL_INFO.about}
            </motion.p>

            {/* Interactive Target Role Pill Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="space-y-2 pt-1"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-cyan-400" />
                  Target Roles
                </span>
                <span className="text-[10.5px] text-slate-500 font-mono">
                  (click a role to highlight matching skills)
                </span>
                {selectedRole && (
                  <button
                    type="button"
                    onClick={() => onSelectRole(null)}
                    className="inline-flex items-center gap-1 text-[10.5px] font-mono text-cyan-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {TARGET_ROLES.map((role) => {
                  const isActive = selectedRole === role;
                  return (
                    <motion.button
                      key={role}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleToggleRole(role)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono font-medium transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 shadow-[0_0_18px_rgba(6,182,212,0.3)]'
                          : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-cyan-500/45 hover:text-cyan-200'
                      }`}
                    >
                      {role}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton
                onClick={handleOpenResume}
                variant="primary"
                title="Download Tushar Sharma CV (PDF)"
                wrapperClassName="w-full sm:w-auto"
                className="px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-extrabold"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/20 border border-slate-950/20">
                  PDF
                </span>
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="gleam"
                wrapperClassName="w-full sm:w-auto"
                className="px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>Contact Directly</span>
              </MagneticButton>
            </motion.div>

            {/* Quick Direct Contact Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-slate-400 font-mono"
            >
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.telHref}
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                <span>GitHub</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Data Network + Floating Abstract Glass Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-5 relative w-full flex flex-col items-center"
          >
            <div className="relative w-full max-w-[540px] h-[250px] sm:h-[340px] lg:h-[350px] rounded-3xl border border-cyan-500/20 bg-slate-950/80 shadow-2xl shadow-cyan-500/10 overflow-hidden">
              {/* Subtle corner HUD brackets */}
              <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-cyan-400/50 rounded-tl-sm z-20" />
              <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-cyan-400/50 rounded-tr-sm z-20" />
              <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-cyan-400/50 rounded-bl-sm z-20" />
              <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-cyan-400/50 rounded-br-sm z-20" />

              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="h-24 w-24 rounded-full border border-cyan-500/30 bg-cyan-500/10 animate-pulse" />
                  </div>
                }
              >
                <DataNetworkCanvas />
              </Suspense>

              <div className="pointer-events-none absolute top-3.5 left-6 flex items-center gap-2 text-[10px] font-mono text-cyan-300/80 uppercase tracking-widest z-20">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>Neural Data Mesh</span>
              </div>
            </div>

            {/* Abstract Floating 3D Glass Telemetry Preview Card */}
            <div className="w-full max-w-[460px] -mt-10 sm:-mt-14 relative z-20 px-1.5 sm:px-0">
              <GlassTelemetryCard />
            </div>
          </motion.div>
        </div>

        {/* Animated JetBrains Mono KPI Strip */}
        <KpiStrip />
      </div>
    </section>
  );
}
