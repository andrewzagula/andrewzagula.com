import { Fragment } from 'react';
import styles from './page.module.css';

export type EntryLink = {
  label: string;
  href: string;
};

type EntryProps = {
  title: string;
  date?: string;
  description?: string;
  links?: EntryLink[];
};

export default function Entry({ title, date, description, links }: EntryProps) {
  return (
    <div>
      <div className={styles.entryHeader}>
        <h3 className={styles.entryTitle}>{title}</h3>
        {date && <span className={styles.entryDate}>{date}</span>}
      </div>
      {(description || links) && (
        <div className={styles.entryBody}>
          {description && <p className={styles.entryDescription}>{description}</p>}
          {links && (
            <span className={styles.entryLinks}>
              {links.map(({ label, href }, index) => (
                <Fragment key={href}>
                  {index > 0 && ' · '}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.entryLink}
                  >
                    {label}
                  </a>
                </Fragment>
              ))}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
