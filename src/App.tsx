import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';
import { PrintResume } from '@/components/print/PrintResume';
import { ResumeModal } from '@/components/print/ResumeModal';
import { AmbientBackdrop } from '@/components/ui/AmbientBackdrop';
import { CursorGlow } from '@/components/ui/CursorGlow';
import type { TargetRole } from '@/data/portfolioData';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<TargetRole | null>(null);

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Tushar_Sharma_CV.pdf';
    link.download = 'Tushar_Sharma_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Dedicated Clean Executive CV View for PDF Export */}
      <div id="print-resume-root" className="hidden print:block">
        <PrintResume mode="print" />
      </div>

      {/* Main Interactive Web Application */}
      <div className="print:hidden relative min-h-dvh bg-[#030712] text-slate-100 selection:bg-cyan-500 selection:text-black overflow-x-clip">
        <AmbientBackdrop />
        <CursorGlow />

        <div className="relative z-10">
          <Navbar onOpenResume={() => setIsResumeOpen(true)} />
          <main>
            <HeroSection
              onOpenResume={() => setIsResumeOpen(true)}
              selectedRole={selectedRole}
              onSelectRole={setSelectedRole}
            />
            <ExperienceSection selectedRole={selectedRole} />
            <SkillsSection
              selectedRole={selectedRole}
              onClearRole={() => setSelectedRole(null)}
            />
            <CredentialsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>

      {/* Interactive Executive CV Modal for On-Screen Review & Download */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownload={handleDownloadCV}
      />
    </MotionConfig>
  );
}

export default App;
