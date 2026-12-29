import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Download, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { MagneticButton } from '@/components/ui/MagneticButton';

interface NavbarProps {
  onOpenResume?: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);

    const updateActive = () => {
      const scrollPos = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      // If near the very bottom, activate Contact
      if (scrollPos + winHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const probeY = scrollPos + Math.min(260, winHeight * 0.35);
      let current = sectionIds[0] ?? 'about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    updateActive();
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300 screen-only ${
        scrolled
          ? 'bg-[#030712]/88 backdrop-blur-2xl border-b border-cyan-500/15 shadow-lg shadow-black/40'
          : 'bg-[#030712]/70 backdrop-blur-xl border-b border-slate-800/60'
      }`}
    >
      {/* Thin Top Cyan Scroll-Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] z-50"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1600px] mx-auto px-3.5 sm:px-6 md:px-8 lg:px-12 h-15 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <a href="#about" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0">
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform shrink-0">
            TS
          </div>
          <div className="leading-tight min-w-0">
            <span className="font-extrabold text-sm sm:text-base text-white tracking-tight block truncate">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[9px] sm:text-[10px] text-cyan-400 font-mono uppercase tracking-widest block truncate">
              CRM • Analytics • MIS
            </span>
          </div>
        </a>

        {/* Desktop Navigation with Active Section Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 bg-slate-900/75 p-1 rounded-full border border-slate-800/90 backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-cyan-500/15 border border-cyan-500/35 shadow-[0_0_16px_rgba(6,182,212,0.18)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {onOpenResume && (
            <MagneticButton
              onClick={onOpenResume}
              variant="gleam"
              title="Download Tushar Sharma CV (PDF)"
              wrapperClassName="hidden sm:inline-flex"
              className="px-3.5 sm:px-4 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </MagneticButton>
          )}

          <MagneticButton
            href="#contact"
            variant="primary"
            wrapperClassName="hidden sm:inline-flex"
            className="px-4 py-2 text-xs"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Contact</span>
          </MagneticButton>

          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="sm:hidden p-2 rounded-xl text-cyan-300 bg-slate-900/90 border border-cyan-500/35 hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Download CV"
              title="Download CV (PDF)"
            >
              <Download className="h-4 w-4" />
            </button>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-300 hover:bg-slate-800/80 border border-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800"
          >
            <div className="px-4 sm:px-6 py-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold block transition-colors border ${
                        isActive
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35'
                          : 'text-slate-300 border-transparent hover:bg-slate-900 hover:text-cyan-400'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-2">
                {onOpenResume && (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenResume();
                    }}
                    className="w-full py-2.5 text-center text-xs font-bold rounded-xl bg-slate-900 text-cyan-300 border border-cyan-500/35 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download CV</span>
                  </button>
                )}

                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 text-center text-xs font-extrabold rounded-xl bg-gradient-to-r from-cyan-500 to-sky-400 text-slate-950 shadow-md block"
                >
                  Contact Directly
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
