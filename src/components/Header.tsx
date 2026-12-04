import type { NavItem } from '../types/portfolio';
import styles from './Header.module.css';

interface HeaderProps {
  name: string;
  nav: NavItem[];
}

export function Header({ name, nav }: HeaderProps) {
  return (
    <header className={styles.header} id="top">
      <div className={`page-shell ${styles.inner}`}>
        <a href="#top" className={styles.wordmark}>
          {name}
        </a>
        <nav aria-label="Primary navigation" className={styles.nav}>
          <ul className={styles.navList}>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={item.href} className={styles.navLink}>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
