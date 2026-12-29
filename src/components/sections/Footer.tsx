import React from 'react';
import { ArrowUp, Linkedin, Github, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] bg-[#030712]/90 border-t border-slate-800/80 text-xs text-slate-400 w-full backdrop-blur-md">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <span className="font-bold text-slate-200">{PERSONAL_INFO.name}</span>
          <span className="text-slate-600">•</span>
          <span className="font-mono text-slate-400">{PERSONAL_INFO.location}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px]">
          <a href="#about" className="hover:text-cyan-400 transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-cyan-400 transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">
            Skills
          </a>
          <a href="#credentials" className="hover:text-cyan-400 transition-colors">
            Credentials
          </a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Tushar Sharma"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 pl-2 hover:text-cyan-400 transition-colors font-mono cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
