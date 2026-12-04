import { RichText } from './RichText';
import styles from './Intro.module.css';

interface IntroProps {
  headline: string;
  intro: string;
  role: string;
  company: string;
  location: string;
}

export function Intro({
  headline,
  intro,
  role,
  company,
  location,
}: IntroProps) {
  return (
    <section className={styles.introSection} aria-labelledby="intro-heading">
      <p className={styles.meta}>
        <span lang="or" className={styles.odiaGreeting}>
          ନମସ୍କାର
        </span>
        <span className={styles.metaSeparator} aria-hidden="true">
          ·
        </span>
        <span>
          {role} · {company} · {location}
        </span>
      </p>
      <h1 id="intro-heading" className={styles.headline}>
        {headline}
      </h1>
      <p className={styles.lead}>
        <RichText text={intro} />
      </p>
    </section>
  );
}
