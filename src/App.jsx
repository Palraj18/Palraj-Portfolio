import React from 'react';
import { MotionConfig } from 'motion/react';
import { AuroraBackground } from './components/layout/AuroraBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Certifications } from './components/sections/Certifications';
import { GitHubActivity } from './components/sections/GitHubActivity';
import { Resume } from './components/sections/Resume';
import { Contact } from './components/sections/Contact';
import { useActiveSection } from './hooks/useActiveSection';
import { useResumeStatus } from './hooks/useResumeStatus';

const NAV_SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
];

export default function App() {
  const [activeSection, selectSection] = useActiveSection(NAV_SECTION_IDS, 'home');
  const resumeStatus = useResumeStatus();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#05060C] text-[#F8FAFC]">
        <AuroraBackground />

        <div className="relative z-10">
          <Navbar activeSection={activeSection} onSelectSection={selectSection} />

          <main id="main-content">
            <Hero
              resumeAvailable={resumeStatus.available}
              onExploreProjects={() => selectSection('projects')}
            />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#22D3EE]/30 to-transparent" />
            <About />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#8B5CF6]/25 to-transparent" />
            <Skills />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#22D3EE]/30 to-transparent" />
            <Projects />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#3B82F6]/25 to-transparent" />
            <Education />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#8B5CF6]/25 to-transparent" />
            <Certifications />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#22D3EE]/25 to-transparent" />
            <GitHubActivity />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#3B82F6]/25 to-transparent" />
            <Resume resumeStatus={resumeStatus} />
            <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[#22D3EE]/30 to-transparent" />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
