import type { ProjectEntry, ProjectLink } from '../types/portfolio';
import { PattachitraFrame } from './PattachitraFrame';
import { RichText } from './RichText';
import styles from './ProjectItem.module.css';

interface ProjectItemProps {
  project: ProjectEntry;
}

function renderLinkValue(link: ProjectLink | undefined, fallbackText: string) {
  if (!link) {
    return <span className={styles.emptyMeta}>{fallbackText}</span>;
  }

  if (link.isPlaceholder) {
    return (
      <span className={styles.placeholderLink}>
        <RichText text={link.href} />
      </span>
    );
  }

  return (
    <a
      href={link.href}
      className={styles.link}
      target="_blank"
      rel="noreferrer"
    >
      {link.href.replace(/^https?:\/\//, '')} ↗
    </a>
  );
}

export function ProjectItem({ project }: ProjectItemProps) {
  const sourceLink = project.links.find(
    (link) => link.label.toLowerCase() === 'source',
  );
  const liveLink = project.links.find(
    (link) => link.label.toLowerCase() === 'live',
  );

  return (
    <article className={`pattachitra-card ${styles.item}`}>
      <PattachitraFrame />
      <div className="editorial-grid">
        <div className="editorial-rail">
          <div className={styles.year}>
            <RichText text={project.year} />
          </div>
          <ul className={styles.stackList} aria-label="Technologies used">
            {project.stack.map((tech) => (
              <li key={tech} className={styles.stackTag}>
                <RichText text={tech} />
              </li>
            ))}
          </ul>
        </div>

        <div className="editorial-body">
          <h3 className={styles.title}>
            <RichText text={project.title} />
          </h3>

          <p className={styles.summary}>
            <RichText text={`${project.built} ${project.tradeoff}`} />
          </p>

          <dl className={styles.metaFooter}>
            <div className={styles.metaCell}>
              <dt className={styles.term}>Role</dt>
              <dd className={styles.desc}>
                <RichText text={project.role} />
              </dd>
            </div>
            <div className={styles.metaCell}>
              <dt className={styles.term}>Outcome</dt>
              <dd className={styles.desc}>
                <RichText text={project.outcome} />
              </dd>
            </div>
            <div className={styles.metaCell}>
              <dt className={styles.term}>Source</dt>
              <dd className={styles.desc}>
                {renderLinkValue(sourceLink, 'Private / not published')}
              </dd>
            </div>
            <div className={styles.metaCell}>
              <dt className={styles.term}>Live</dt>
              <dd className={styles.desc}>
                {renderLinkValue(liveLink, 'Not deployed')}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
