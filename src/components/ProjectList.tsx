import { useRef, type KeyboardEvent } from 'react';
import type { ProjectCategory, ProjectEntry } from '../types/portfolio';
import { ProjectItem } from './ProjectItem';
import styles from './ProjectList.module.css';

interface ProjectListProps {
  projects: ProjectEntry[];
  categories: ProjectCategory[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  filterSectionRef: React.RefObject<HTMLButtonElement | null>;
}

export function ProjectList({
  projects,
  categories,
  activeCategory,
  onSelectCategory,
  filterSectionRef,
}: ProjectListProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeCategory),
        );

  const countFor = (category: ProjectCategory) =>
    category === 'All'
      ? projects.length
      : projects.filter((p) => p.categories.includes(category)).length;

  const handleFilterKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="projects"
      className="section-block"
      aria-labelledby="projects-heading"
    >
      <div className="section-header">
        <h2 id="projects-heading" className="section-kicker">
          <span className="section-num">02 /</span> Personal Projects
        </h2>

        {projects.length > 0 && (
          <div
            className={styles.filterGroup}
            role="group"
            aria-label="Filter personal projects by focus area"
          >
            {categories.map((category, index) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                    if (index === 0) {
                      filterSectionRef.current = el;
                    }
                  }}
                  type="button"
                  aria-pressed={isActive}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ''
                  }`}
                  onClick={() => onSelectCategory(category)}
                  onKeyDown={(e) => handleFilterKeyDown(e, index)}
                >
                  <span>{category}</span>
                  <span className={styles.count}>{countFor(category)}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {projects.length > 0 && (
        <p className={styles.liveStatus} aria-live="polite">
          Showing {visibleProjects.length} of {projects.length} personal projects
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}.
        </p>
      )}

      <div className={styles.list}>
        {visibleProjects.length > 0 ? (
          visibleProjects.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))
        ) : (
          <p className={styles.emptyState}>
            {activeCategory === 'All'
              ? 'Genuine personal projects and public work samples will be added here as they become available.'
              : `No personal projects tagged under ${activeCategory} yet.`}
          </p>
        )}
      </div>
    </section>
  );
}
