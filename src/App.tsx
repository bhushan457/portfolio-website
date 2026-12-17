import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type NavItem } from './components/Navbar';
import {
  CertificationsSection,
  ExperienceSection,
  ResearchSection,
} from './components/OptionalSections';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import { portfolioConfig } from './config/portfolioConfig';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const navItems: NavItem[] = useMemo(() => {
    const items: NavItem[] = [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'education', label: 'Education' },
    ];

    if (portfolioConfig.experience.length > 0) {
      items.push({ id: 'experience', label: 'Experience' });
    }
    if (portfolioConfig.research.length > 0) {
      items.push({ id: 'research', label: 'Research' });
    }
    if (portfolioConfig.certifications.length > 0) {
      items.push({ id: 'certifications', label: 'Certifications' });
    }

    items.push({ id: 'contact', label: 'Contact' });
    return items;
  }, []);

  const sectionIds = useMemo(
    () => ['hero', ...navItems.map((item) => item.id)],
    [navItems]
  );

  const activeSection = useScrollSpy(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-navy-950 dark:text-slate-100">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="focus-ring sr-only fixed left-4 top-4 z-50 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only"
        >
          Skip to main content
        </a>

        {/* Subtle architectural grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-grid-light bg-[size:44px_44px] opacity-60 dark:bg-grid-dark dark:opacity-100"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar
            navItems={navItems}
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={() => setResumeOpen(true)}
          />

          <main id="main-content" className="flex-1">
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Skills />
            <Projects onSelectProject={setSelectedProject} />
            <Education />
            <ExperienceSection />
            <ResearchSection />
            <CertificationsSection />
            <Contact />
          </main>

          <Footer navItems={navItems} />
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
