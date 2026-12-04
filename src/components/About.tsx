import type { StackRow } from '../types/portfolio';
import { RichText } from './RichText';
import styles from './About.module.css';

interface AboutProps {
  paragraphs: string[];
  stack: StackRow[];
}

export function About({ paragraphs, stack }: AboutProps) {
  return (
    <section id="about" className="section-block" aria-labelledby="about-heading">
      <div className="section-header">
        <h2 id="about-heading" className="section-kicker">
          <span className="section-num">03 /</span> About
        </h2>
      </div>

      <div className={styles.columns}>
        <div className={styles.bioColumn}>
          <h3 className={styles.subLabel}>Background</h3>
          <div className={styles.prose}>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </div>

        <div className={styles.toolsColumn}>
          <h3 className={styles.subLabel}>Tools &amp; Focus</h3>
          <dl className={styles.stackList}>
            {stack.map((row) => (
              <div key={row.area} className={styles.stackRow}>
                <dt className={styles.stackArea}>{row.area}</dt>
                <dd className={styles.stackTools}>
                  <RichText text={row.tools} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
