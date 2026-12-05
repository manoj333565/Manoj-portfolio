import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { NotFoundPage } from './components/NotFoundPage';
import { ParticleField } from './components/ParticleField';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { Footer } from './layouts/Footer';
import { Navbar } from './layouts/Navbar';
import { AboutSection } from './sections/AboutSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const sectionIds = useMemo(
    () => ['hero', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const isHomeRoute = pathname === '/' || pathname === '/index.html';

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-tech-grid relative min-h-screen w-full overflow-x-clip">
        {/* Ambient radial depth lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/4 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[130px] dark:bg-cyan-500/15" />
          <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-violet-600/12 blur-[140px] dark:bg-violet-600/16" />
          <div className="absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[130px] dark:bg-blue-600/14" />
        </div>

        <ParticleField theme={theme} />
        <CustomCursor />

        {!isHomeRoute ? (
          <NotFoundPage onGoHome={handleGoHome} />
        ) : (
          <>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-cyan-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>

            <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

            <main id="main-content" className="relative z-10">
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ExperienceSection />
              <CertificationsSection />
              <ContactSection />
            </main>

            <Footer />
            <BackToTop />
          </>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
