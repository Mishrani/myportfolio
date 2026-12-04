import { useCallback, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IkatDivider } from './components/IkatDivider';
import { IkatTopBand } from './components/IkatTopBand';
import { Intro } from './components/Intro';
import { ProjectList } from './components/ProjectList';
import { ServiceHistory } from './components/ServiceHistory';
import { experience } from './data/experience';
import {
  personalProjects,
  projectCategories,
} from './data/personalProjects';
import { profile } from './data/profile';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import type { ProjectCategory } from './types/portfolio';

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const firstFilterRef = useRef<HTMLButtonElement | null>(null);

  const handleResetFilter = useCallback(() => {
    setActiveCategory('All');
  }, []);

  const handleFocusFilter = useCallback(() => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      projectsSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    firstFilterRef.current?.focus({ preventScroll: true });
  }, []);

  useKeyboardNavigation({
    navItems: profile.nav,
    onResetFilter: handleResetFilter,
    onFocusFilter: handleFocusFilter,
  });

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <IkatTopBand />

      <Header name={profile.shortName} nav={profile.nav} />

      <main id="main-content" className="page-shell">
        <Intro
          headline={profile.headline}
          intro={profile.intro}
          role={profile.role}
          company={profile.company}
          location={profile.location}
        />

        <IkatDivider />

        <ServiceHistory entries={experience} />

        <IkatDivider />

        <ProjectList
          projects={personalProjects}
          categories={projectCategories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          filterSectionRef={firstFilterRef}
        />

        <IkatDivider />

        <About paragraphs={profile.about} stack={profile.stack} />

        <IkatDivider />

        <Contact lead={profile.contactLead} contacts={profile.contacts} />
      </main>

      <Footer name={profile.name} location={profile.location} />
    </>
  );
}

export default App;
