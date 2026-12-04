import type { ExperienceEntry } from '../types/portfolio';
import { PattachitraFrame } from './PattachitraFrame';
import { RichText } from './RichText';
import styles from './ServiceHistory.module.css';

interface ServiceHistoryProps {
  entries: ExperienceEntry[];
}

export function ServiceHistory({ entries }: ServiceHistoryProps) {
  return (
    <section
      id="experience"
      className="section-block"
      aria-labelledby="experience-heading"
    >
      <div className="section-header">
        <h2 id="experience-heading" className="section-kicker">
          <span className="section-num">01 /</span> Service History
        </h2>
      </div>

      <div className={styles.list}>
        {entries.map((entry) => (
          <article key={entry.id} className={`pattachitra-card ${styles.item}`}>
            <PattachitraFrame />
            <div className="editorial-grid">
              <div className="editorial-rail">
                <div className={styles.tenure}>
                  <RichText text={entry.tenure} />
                </div>
                {entry.location && (
                  <div className={styles.location}>{entry.location}</div>
                )}
                {entry.stack && entry.stack.length > 0 && (
                  <ul className={styles.stackList} aria-label="Technologies">
                    {entry.stack.map((tech) => (
                      <li key={tech} className={styles.stackTag}>
                        <RichText text={tech} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="editorial-body">
                <h3 className={styles.role}>
                  <RichText text={entry.role} />
                </h3>
                <p className={styles.company}>
                  <RichText text={entry.company} />
                </p>
                <p className={styles.details}>
                  <RichText text={entry.projectDetails} />
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
