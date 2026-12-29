import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BarChart3, Users, PieChart, Cpu, X } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  ROLE_SKILL_MAP,
  type SkillCategory,
  type TargetRole,
} from '@/data/portfolioData';
import { Card3D } from '@/components/ui/Card3D';

interface SkillsSectionProps {
  selectedRole: TargetRole | null;
  onClearRole: () => void;
}

type FilterKey = 'all' | SkillCategory['id'];

const FILTER_TABS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'analytics', label: 'Analytics & MIS' },
  { id: 'crm', label: 'CRM & Ops' },
  { id: 'reporting', label: 'Reporting' },
  { id: 'tools', label: 'Tools' },
];

const categoryIcons: Record<SkillCategory['id'], React.ReactNode> = {
  analytics: <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6" />,
  crm: <Users className="h-5 w-5 sm:h-6 sm:w-6" />,
  reporting: <PieChart className="h-5 w-5 sm:h-6 sm:w-6" />,
  tools: <Cpu className="h-5 w-5 sm:h-6 sm:w-6" />,
};

export function SkillsSection({ selectedRole, onClearRole }: SkillsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const highlightedSkills = selectedRole ? new Set(ROLE_SKILL_MAP[selectedRole]) : null;
  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 relative border-t border-slate-800/80 w-full overflow-x-clip"
    >
      {/* Lightweight radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(480px 300px at 22% 50%, rgba(6, 182, 212, 0.08), transparent 70%), radial-gradient(440px 280px at 78% 80%, rgba(99, 102, 241, 0.08), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-10 sm:space-y-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-bold uppercase tracking-wider font-mono">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical Skills &amp; Capabilities
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            Structured domain expertise across operational analytics, CRM lifecycle governance, executive reporting, and analytical reporting tools.
          </p>
        </motion.div>

        {/* Interactive Category Filter Tabs with layoutId */}
        <div className="flex flex-col items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 sm:px-5 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive ? 'text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 shadow-lg shadow-cyan-500/25"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Target Role Filter Indicator */}
          <AnimatePresence>
            {selectedRole && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/12 border border-cyan-500/35 text-xs font-mono text-cyan-200"
              >
                <span>
                  Highlighting skills for <strong className="text-white">{selectedRole}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearRole}
                  className="p-0.5 rounded-full hover:bg-cyan-500/20 text-cyan-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Clear role highlight"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skills Bento Grid */}
        <motion.div
          layout
          className={`grid gap-4 sm:gap-6 w-full ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const hasMatch =
                highlightedSkills === null ||
                category.skills.some((s) => highlightedSkills.has(s));

              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: hasMatch ? 1 : 0.45, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.28 }}
                  className="h-full"
                >
                  <Card3D
                    glowColor={`${category.color}38`}
                    fullHeight
                    maxTilt={6}
                    className={`space-y-4 ${
                      highlightedSkills && hasMatch
                        ? '!border-cyan-500/35'
                        : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="h-11 w-11 sm:h-12 sm:w-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
                          style={{
                            backgroundColor: `${category.color}1f`,
                            color: category.color,
                            border: `1px solid ${category.color}45`,
                          }}
                        >
                          {categoryIcons[category.id]}
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800">
                          {category.skills.length} skills
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {category.title}
                      </h3>

                      <div className="flex flex-wrap gap-1.5">
                        {category.skills.map((skill) => {
                          const isHighlighted = highlightedSkills?.has(skill);
                          const isDimmed = highlightedSkills !== null && !isHighlighted;
                          return (
                            <span
                              key={skill}
                              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all duration-300 ${
                                isHighlighted
                                  ? 'bg-cyan-500/20 text-cyan-100 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                                  : isDimmed
                                    ? 'bg-slate-900/40 text-slate-500 border-slate-800/60'
                                    : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-cyan-500/40 hover:text-white'
                              }`}
                            >
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </Card3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
