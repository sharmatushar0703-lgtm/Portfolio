import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  UserRound,
  TrendingUp,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Settings,
  PieChart,
  Code2,
  GraduationCap,
  Award,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  SKILL_CATEGORIES,
  EDUCATION,
  CERTIFICATIONS,
  TARGET_ROLES,
  type SkillCategory,
} from '@/data/portfolioData';

interface PrintResumeProps {
  mode?: 'print' | 'preview';
  pageNumber?: 1 | 2;
}

const skillIcons: Record<SkillCategory['id'], React.ReactNode> = {
  analytics: <BarChart3 className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
  crm: <Settings className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
  reporting: <PieChart className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
  tools: <Code2 className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
};

export function PrintResume({ mode = 'print', pageNumber }: PrintResumeProps) {
  const isPrint = mode === 'print';
  const parulExp = EXPERIENCES.find((e) => e.company.includes('Parul')) || EXPERIENCES[0];
  const sofconExp = EXPERIENCES.find((e) => e.company.includes('Sofcon')) || EXPERIENCES[1];

  const renderSectionHeading = (icon: React.ReactNode, title: string) => (
    <div className="flex items-center gap-2 pb-1.5 mb-2.5 border-b-2 border-slate-900">
      {icon}
      <h2 className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.06em] text-slate-950">
        {title}
      </h2>
    </div>
  );

  // Page 1 — Exact replica of uploaded CV Page 1
  const renderPage1 = () => (
    <div
      className={`resume-page-content ${
        isPrint ? 'print-page page-1' : 'min-h-[268mm]'
      } flex flex-col justify-start text-slate-900 bg-white`}
    >
      {/* Top Identity Header */}
      <header className="mb-4 avoid-break">
        <h1 className="text-2xl sm:text-[28px] font-black tracking-tight text-slate-950 leading-tight">
          {PERSONAL_INFO.name}
        </h1>
        <p className="text-xs sm:text-[13px] font-bold text-[#1e3a8a] mt-0.5 leading-snug">
          {PERSONAL_INFO.headline}
        </p>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-2.5 text-[10.5px] sm:text-[11px] text-slate-700">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1 hover:text-[#1e3a8a] transition-colors"
          >
            <Mail className="w-3 h-3 text-slate-800 shrink-0" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
          <span className="text-slate-400">•</span>
          <a
            href={PERSONAL_INFO.telHref}
            className="inline-flex items-center gap-1 hover:text-[#1e3a8a] transition-colors"
          >
            <Phone className="w-3 h-3 text-slate-800 shrink-0" />
            <span>{PERSONAL_INFO.phone}</span>
          </a>
          <span className="text-slate-400">•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-800 shrink-0" />
            <span>{PERSONAL_INFO.location}</span>
          </span>
          <span className="text-slate-400">•</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-[#1d4ed8] transition-colors"
          >
            <Linkedin className="w-3 h-3 text-[#0a66c2] shrink-0" />
            <span>LinkedIn</span>
          </a>
          <span className="text-slate-400">•</span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-[#1d4ed8] transition-colors"
          >
            <Github className="w-3 h-3 text-slate-900 shrink-0" />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      {/* Professional Summary */}
      <section className="mb-4 avoid-break">
        {renderSectionHeading(
          <UserRound className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
          'Professional Summary'
        )}

        <p className="text-[11px] sm:text-[11.5px] leading-[1.58] text-slate-700">
          <strong className="text-slate-950 font-semibold">System Executive</strong> with 3+ years of experience at{' '}
          <strong className="text-slate-950 font-semibold">Parul University</strong> and overall professional experience beginning in 2019, specializing in CRM operations, operational data analytics, MIS &amp; management reporting, admissions workflows, and process optimization. Proven expertise in translating complex operational datasets into structured reporting logic, executive dashboards, and analytical reporting tools. Adept at cross-functional coordination, data validation, and process improvement to empower executive decision-making.
        </p>

        {/* Target Roles Box */}
        <div className="mt-3 p-2.5 sm:px-3 rounded-lg bg-slate-50 border border-slate-200/90 flex flex-wrap items-center gap-1.5">
          <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a] mr-1">
            Target Roles:
          </span>
          {TARGET_ROLES.map((role) => (
            <span
              key={role}
              className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800 text-[9.5px] sm:text-[10px] font-semibold leading-snug"
            >
              {role}
            </span>
          ))}
        </div>
      </section>

      {/* Career Progression & Growth Timeline */}
      <section className="mb-4 avoid-break">
        {renderSectionHeading(
          <TrendingUp className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
          'Career Progression & Growth Timeline'
        )}

        <div
          className={`flex ${
            isPrint ? 'flex-row items-stretch' : 'flex-col sm:flex-row sm:items-stretch'
          } gap-2 sm:gap-2.5`}
        >
          {/* Earlier Role */}
          <div className="flex-1 rounded-lg bg-slate-50 border border-slate-200/90 p-3">
            <p className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
              SEP 2019 – APR 2023
            </p>
            <p className="text-xs sm:text-[13px] font-extrabold text-slate-950 mt-0.5">
              Center Head
            </p>
            <p className="text-[10.5px] sm:text-[11px] text-slate-600 mt-0.5">
              Sofcon India Pvt. Ltd.
            </p>
          </div>

          <div
            className={`flex items-center justify-center shrink-0 text-slate-400 ${
              isPrint ? '' : 'rotate-90 sm:rotate-0'
            }`}
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4" />
          </div>

          {/* Current Role */}
          <div className="flex-1 rounded-lg bg-slate-50 border border-slate-200/90 p-3">
            <p className="text-[9.5px] font-bold uppercase tracking-wider text-[#1e3a8a]">
              MAY 2023 – PRESENT
            </p>
            <p className="text-xs sm:text-[13px] font-extrabold text-slate-950 mt-0.5">
              System Executive
            </p>
            <p className="text-[10.5px] sm:text-[11px] text-slate-600 mt-0.5">
              Parul University (Central Contact Center)
            </p>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="mb-3 avoid-break flex-1">
        {renderSectionHeading(
          <Briefcase className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
          'Professional Experience'
        )}

        {/* Parul University */}
        {parulExp && (
          <div className="mb-4">
            <div className="flex flex-wrap justify-between items-baseline gap-x-2 gap-y-0.5">
              <div className="text-xs sm:text-[13px]">
                <strong className="font-extrabold text-slate-950">{parulExp.company}</strong>
                <span className="text-slate-600 font-normal"> — {parulExp.location}</span>
              </div>
              <span className="text-[10.5px] sm:text-[11px] font-semibold text-slate-700">
                {parulExp.period}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-0.5 mb-2">
              <span className="text-[11px] sm:text-[11.5px] font-bold text-[#1e3a8a]">
                {parulExp.role}
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200/80 text-[#1d4ed8] text-[9px] font-bold uppercase tracking-wide">
                {parulExp.badge}
              </span>
            </div>

            <ul className="list-disc list-outside pl-4 space-y-1.5 text-[10.5px] sm:text-[11px] leading-[1.52] text-slate-700">
              {parulExp.bulletPoints.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Sofcon India Pvt. Ltd. */}
        {sofconExp && (
          <div className="pt-2 border-t border-slate-200/80">
            <div className="flex flex-wrap justify-between items-baseline gap-x-2 gap-y-0.5">
              <div className="text-xs sm:text-[13px]">
                <strong className="font-extrabold text-slate-950">{sofconExp.company}</strong>
                <span className="text-slate-600 font-normal"> — {sofconExp.location}</span>
              </div>
              <span className="text-[10.5px] sm:text-[11px] font-semibold text-slate-700">
                {sofconExp.period}
              </span>
            </div>

            <p className="text-[11px] sm:text-[11.5px] font-bold text-[#1e3a8a] mt-0.5 mb-2">
              {sofconExp.role.replace('–', '|')}
            </p>

            <ul className="list-disc list-outside pl-4 space-y-1.5 text-[10.5px] sm:text-[11px] leading-[1.52] text-slate-700">
              {sofconExp.bulletPoints.map((bullet, idx) => {
                const colonIdx = bullet.indexOf(':');
                const hasPrefix = colonIdx > 0 && colonIdx < 32;
                return (
                  <li key={idx}>
                    {hasPrefix ? (
                      <>
                        <strong className="text-slate-900 font-bold">
                          {bullet.slice(0, colonIdx + 1)}
                        </strong>
                        {bullet.slice(colonIdx + 1)}
                      </>
                    ) : (
                      bullet
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      {/* Page 1 Footer */}
      <footer className="pt-2.5 mt-auto border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400">
        <span>{PERSONAL_INFO.name} • Curriculum Vitae</span>
        <span>Page 1 of 2</span>
      </footer>
    </div>
  );

  // Page 2 — Exact replica of uploaded CV Page 2
  const renderPage2 = () => (
    <div
      className={`resume-page-content ${
        isPrint ? 'print-page page-2' : 'min-h-[268mm]'
      } flex flex-col justify-start text-slate-900 bg-white`}
    >
      {/* Compact Page 2 Header */}
      <header className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-slate-200">
        <span className="text-base sm:text-lg font-black tracking-tight text-slate-950">
          {PERSONAL_INFO.name}
        </span>
        <span className="text-[10.5px] sm:text-[11.5px] font-bold text-[#1e3a8a]">
          {PERSONAL_INFO.headline}
        </span>
      </header>

      {/* Core Competencies & Technical Skills */}
      <section className="mb-6 avoid-break">
        {renderSectionHeading(
          <CheckCircle2 className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
          'Core Competencies & Technical Skills'
        )}

        <div className={`grid gap-3 ${isPrint ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-md border border-slate-200 border-t-2 border-t-[#1d4ed8] bg-white p-3.5"
            >
              <div className="flex items-center gap-2 mb-2.5">
                {skillIcons[category.id]}
                <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.05em] text-slate-950">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded border border-slate-200/90 bg-slate-50/80 text-slate-800 text-[10px] sm:text-[10.5px] font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-6 avoid-break">
        {renderSectionHeading(
          <GraduationCap className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
          'Education'
        )}

        <div className="space-y-3">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-md border border-slate-200 bg-white px-4 py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-1.5"
            >
              <div>
                <p className="text-xs sm:text-[13px] font-extrabold text-slate-950">
                  {edu.degree}
                </p>
                <p className="text-[10.5px] sm:text-[11px] text-slate-600 mt-0.5">
                  {edu.institution} • {edu.location}
                </p>
              </div>
              <span className="text-[10.5px] sm:text-[11px] font-semibold text-slate-700 shrink-0">
                {edu.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-4 avoid-break">
        {renderSectionHeading(
          <Award className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0" />,
          'Certifications'
        )}

        <div className="space-y-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="rounded-md border border-slate-200 border-l-[3px] border-l-[#1d4ed8] bg-white px-4 py-3.5"
            >
              <p className="text-xs sm:text-[13px] font-extrabold text-slate-950">
                {cert.title}
              </p>
              <p className="text-[10.5px] sm:text-[11px] font-bold text-[#1e3a8a] mt-0.5">
                {cert.issuer}
              </p>
              <p className="text-[10.5px] sm:text-[11px] text-slate-600 leading-relaxed mt-1">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Page 2 Footer */}
      <footer className="pt-2.5 mt-auto border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400">
        <span>{PERSONAL_INFO.name} • Curriculum Vitae</span>
        <span>Page 2 of 2</span>
      </footer>
    </div>
  );

  if (mode === 'preview') {
    if (pageNumber === 1) return renderPage1();
    if (pageNumber === 2) return renderPage2();
    return (
      <div className="space-y-8">
        {renderPage1()}
        {renderPage2()}
      </div>
    );
  }

  return (
    <div className="bg-white text-slate-900 font-sans w-full max-w-[210mm] mx-auto text-left leading-normal">
      {renderPage1()}
      {renderPage2()}
    </div>
  );
}

export default PrintResume;
