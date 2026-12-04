import styles from './Footer.module.css';

interface FooterProps {
  name: string;
  location: string;
}

export function Footer({ name, location }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={`page-shell ${styles.inner}`}>
        <div className={styles.identity}>
          <span className={styles.name}>{name}</span>
          <span className={styles.location}>{location}</span>
        </div>

        <ul className={styles.shortcuts} aria-label="Keyboard shortcuts">
          <li className={styles.shortcutItem}>
            <kbd className={styles.key}>1–4</kbd>
            <span>Jump sections</span>
          </li>
          <li className={styles.shortcutItem}>
            <kbd className={styles.key}>/</kbd>
            <span>Filter projects</span>
          </li>
          <li className={styles.shortcutItem}>
            <kbd className={styles.key}>Esc</kbd>
            <span>Reset filter</span>
          </li>
        </ul>
      </div>
    </footer>
  );
}
