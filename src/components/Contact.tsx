import type { ContactLink } from '../types/portfolio';
import { RichText } from './RichText';
import styles from './Contact.module.css';

interface ContactProps {
  lead: string;
  contacts: ContactLink[];
}

export function Contact({ lead, contacts }: ContactProps) {
  return (
    <section
      id="contact"
      className="section-block"
      aria-labelledby="contact-heading"
    >
      <div className="section-header">
        <h2 id="contact-heading" className="section-kicker">
          <span className="section-num">04 /</span> Contact
        </h2>
      </div>

      <div className={styles.columns}>
        <div className={styles.leadColumn}>
          <p className={styles.lead}>{lead}</p>
        </div>

        <dl className={styles.list}>
          {contacts.map((item) => (
            <div key={item.label} className={styles.row}>
              <dt className={styles.label}>{item.label}</dt>
              <dd className={styles.value}>
                {item.isPlaceholder ? (
                  <RichText text={item.value} />
                ) : (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {item.value}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
