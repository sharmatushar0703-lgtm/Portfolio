import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES, type TargetRole } from '@/data/portfolioData';
import { Card3D } from '@/components/ui/Card3D';

interface ExperienceSectionProps {
  selectedRole: TargetRole | null;
}

export function ExperienceSection({ selectedRole }: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-20 sm:py-28 relative w-full overflow-x-clip border-t border-slate-800/70">
      {/* Lightweight radial glow */}
      <div
        className="absolute top-1/4 right-0 w-[520px] h-[420px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.08), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-12 sm:space-y-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-bold uppercase tracking-wider font-mono">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Career Progression</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            Proven progression across CRM ecosystem operations, admissions lifecycle management, high-volume data validation, and executive MIS reporting since 2019.
          </p>
        </motion.div>

        {/* Scroll-Driven Glowing Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 md:pl-0">
          {/* Static Background Track */}
          <div
            className="absolute left-[11px] sm:left-[19px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-slate-800/90 rounded-full"
            aria-hidden="true"
          />

          {/* Glowing Cyan Scroll-Driven Progress Beam */}
          <motion.div
            style={
              prefersReducedMotion
                ? { scaleY: 1, transformOrigin: 'top center' }
                : { scaleY: beamScaleY, transformOrigin: 'top center' }
            }
            className="absolute left-[11px] sm:left-[19px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-300 via-cyan-500 to-indigo-400 rounded-full shadow-[0_0_16px_rgba(6,182,212,0.85)]"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-14">
            {EXPERIENCES.map((exp, index) => {
              const isLeftDesktop = index % 2 === 0;
              const roleMatched =
                selectedRole !== null && exp.relatedRoles.includes(selectedRole);

              return (
                <div
                  key={exp.company}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                >
                  {/* Milestone Node */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="absolute -left-[20px] sm:-left-[28px] md:left-1/2 -translate-x-1/2 top-6 z-20 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="h-5 w-5 rounded-full bg-[#030712] border-2 border-cyan-400 shadow-[0_0_18px_rgba(6,182,212,0.8)] flex items-center justify-center">
                      <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
                    </span>
                  </motion.div>

                  {/* Period Milestone Pill (Opposite side on Desktop) */}
                  <div
                    className={`hidden md:flex flex-col pt-5 ${
                      isLeftDesktop
                        ? 'md:order-2 md:items-start md:pl-4'
                        : 'md:order-1 md:items-end md:pr-4'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: isLeftDesktop ? 16 : -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.45 }}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold border shadow-md ${
                        exp.badge
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 shadow-cyan-500/10'
                          : 'bg-slate-900/90 text-slate-300 border-slate-700/80'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{exp.shortPeriod}</span>
                    </motion.div>
                    <span className="text-xs text-slate-400 font-mono mt-2 flex items-center gap-1.5 px-1">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Experience Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={
                      isLeftDesktop ? 'md:order-1 md:pr-4' : 'md:order-2 md:pl-4'
                    }
                  >
                    <Card3D
                      glowColor={
                        exp.badge
                          ? 'rgba(6, 182, 212, 0.28)'
                          : 'rgba(56, 189, 248, 0.2)'
                      }
                      maxTilt={5}
                      className={`space-y-4 ${
                        roleMatched
                          ? '!border-cyan-400/55 shadow-[0_0_28px_rgba(6,182,212,0.16)]'
                          : ''
                      }`}
                    >
                      <div className="space-y-2 border-b border-slate-800/80 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/35">
                            <Calendar className="h-3 w-3" />
                            {exp.shortPeriod}
                          </span>
                          {exp.badge && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              {exp.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                          {exp.company}
                        </h3>
                        <p className="text-sm font-bold text-cyan-400">
                          {exp.role}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 font-mono">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {exp.summary}
                      </p>

                      {/* Bullets */}
                      <ul className="space-y-2.5 pt-1">
                        {exp.bulletPoints.map((bullet, idx) => {
                          const colonIdx = bullet.indexOf(':');
                          const hasPrefix = colonIdx > 0 && colonIdx < 32;
                          return (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-slate-300 leading-relaxed"
                            >
                              <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                              <span>
                                {hasPrefix ? (
                                  <>
                                    <strong className="text-white font-semibold">
                                      {bullet.slice(0, colonIdx + 1)}
                                    </strong>
                                    {bullet.slice(colonIdx + 1)}
                                  </>
                                ) : (
                                  bullet
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Card3D>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
