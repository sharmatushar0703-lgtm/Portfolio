import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '@/data/portfolioData';
import { Card3D } from '@/components/ui/Card3D';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="py-20 sm:py-28 relative w-full overflow-x-clip border-t border-slate-800/70"
    >
      {/* Lightweight radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(560px 300px at 50% 50%, rgba(6, 182, 212, 0.08), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-12 sm:space-y-14 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-bold uppercase tracking-wider font-mono">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Credentials &amp; Education
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            Formal academic foundation in commerce alongside verified certifications in data modeling and government MIS compliance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 w-full items-start">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono pb-1">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <Card3D
                  key={edu.degree}
                  glowColor="rgba(6, 182, 212, 0.24)"
                  maxTilt={6}
                  className="space-y-2.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {edu.degree}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/12 text-cyan-300 border border-cyan-500/30 font-mono shrink-0 w-fit">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-300">
                    {edu.institution}, {edu.location}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-0.5">
                    {edu.description}
                  </p>
                </Card3D>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column (with holographic sheen sweep on hover) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono pb-1">
              <Award className="h-4 w-4" />
              <span>Certifications</span>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <Card3D
                  key={cert.title}
                  glowColor="rgba(16, 185, 129, 0.25)"
                  holographicSheen
                  maxTilt={6}
                  className="space-y-2.5 border-slate-700/80"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 font-mono shrink-0 w-fit">
                      <CheckCircle2 className="h-3 w-3" />
                      {cert.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-cyan-300">
                    {cert.issuer}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed pt-0.5">
                    {cert.description}
                  </p>
                </Card3D>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
