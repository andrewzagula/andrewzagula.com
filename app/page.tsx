'use client';

import { Fragment, useEffect, useState } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';
import { TypeAnimation } from 'react-type-animation';
import Entry from './Entry';
import styles from './page.module.css';
import { projects } from './projects';

type Theme = 'light' | 'dark';

const socialLinks = [
  { label: 'Email', href: 'mailto:andrewzagula800@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/andrewzagula' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrewzagula/' },
  { label: 'X', href: 'https://x.com/andrewzagula' },
];

export default function Home() {
  // The inline script in layout.tsx has already resolved the theme onto <html>,
  // so read it back instead of guessing and correcting after paint.
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document === 'undefined'
      ? 'light'
      : document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );
  const [choseExplicitly, setChoseExplicitly] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = window.localStorage.getItem('theme');
    return stored === 'light' || stored === 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // Keep following the OS until the visitor picks a theme themselves.
  useEffect(() => {
    if (choseExplicitly) return;

    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setTheme(query.matches ? 'dark' : 'light');

    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [choseExplicitly]);

  const toggleTheme = () => {
    setTheme(currentTheme => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      window.localStorage.setItem('theme', nextTheme);
      return nextTheme;
    });
    setChoseExplicitly(true);
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <section className={styles.heroSection}>
          <div className={styles.heroHeader}>
            <h1 className={styles.heroTitle}>
              {/* Hidden copy of the finished headline. It reserves the exact
                  height the typewriter will end up needing, including any
                  wrapping on narrow screens, so the page doesn't shift down
                  as the text types in. */}
              <span className={styles.heroTitlePlaceholder} aria-hidden="true">
                Hey, I&apos;m Andrew
              </span>
              <TypeAnimation
                sequence={["Hey, I'm Andrew", 2000]}
                wrapper="span"
                speed={25}
                cursor={false}
                repeat={0}
              />
            </h1>
            {/* Both states are rendered and swapped by CSS so the button is
                already correct on the first paint, before React hydrates. */}
            <button
              type="button"
              className={styles.themeToggle}
              onClick={toggleTheme}
              title="Toggle theme"
            >
              <LuSun className={`${styles.themeToggleIcon} ${styles.lightOnly}`} aria-hidden="true" />
              <LuMoon className={`${styles.themeToggleIcon} ${styles.darkOnly}`} aria-hidden="true" />
              <span className={`${styles.srOnly} ${styles.lightOnly}`}>
                Current theme: light. Switch to dark mode
              </span>
              <span className={`${styles.srOnly} ${styles.darkOnly}`}>
                Current theme: dark. Switch to light mode
              </span>
            </button>
          </div>
          <p className={styles.heroSocials}>
            {socialLinks.map(({ label, href }, index) => (
              <Fragment key={label}>
                {index > 0 && <span className={styles.heroSocialSeparator} aria-hidden="true">/</span>}
                <a
                  href={href}
                  className={styles.heroSocialLink}
                  {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {label}
                </a>
              </Fragment>
            ))}
          </p>
        </section>

        <section className={styles.sectionLarge}>
          <h2 className={styles.sectionTitleLarge}>Experience</h2>

          <div className={styles.entryList}>
            <Entry
              title="Member of Technical Staff, Frist"
              date="Jan 2026 – Present"
              description="RL environments and evaluations"
              links={[
                { label: 'Website', href: 'https://frist.ai' },
              ]}
            />

            <Entry
              title="Software Engineer Intern, FinalDose"
              date="Aug – Oct 2026"
              description="Programmable cancer elimination (YC P26)"
              links={[
                { label: 'Website', href: 'https://www.finaldose.ai/' },
              ]}
            />

            <Entry
              title="Software Engineer Intern, Terranox AI"
              date="Jun – Aug 2026"
              description="AI-powered uranium discovery (YC W26)"
              links={[
                { label: 'Website', href: 'https://terranox.ai/' },
              ]}
            />

            <Entry
              title="Student Researcher, University of California, Berkeley"
              date="Jul 2024 – Dec 2025"
              // \u2011 is a non-breaking hyphen, so "Lock-LLM" never splits across lines.
              description={'LLM jailbreaking (first-author NeurIPS 2025 Lock\u2011LLM)'}
              links={[
                { label: 'arXiv', href: 'https://arxiv.org/abs/2511.02376' },
              ]}
            />

            <Entry
              title="Research Intern, Boston University"
              date="Jun – Aug 2025"
              description="VLM benchmarking (co-author CVPR 2026)"
              links={[
                { label: 'arXiv', href: 'https://arxiv.org/abs/2512.10932' },
              ]}
            />
          </div>
        </section>

        <section className={styles.sectionLarge}>
          <h2 className={styles.sectionTitleLarge}>Education</h2>

          <div className={styles.entryList}>
            <Entry
              title="California Institute of Technology"
              date="On leave"
              description="B.S., Computer Science"
            />

            <Entry
              title="Bridgewater-Raritan High School"
              date="2026"
              description="High School Diploma"
            />
          </div>
        </section>

        <section className={styles.sectionLarge}>
          <h2 className={styles.sectionTitleLarge}>Awards</h2>

          <div className={styles.entryList}>
            <Entry
              title="2x USA Mathematical Olympiad Qualifier"
              date="2025–26"
              description="139.5 AMC 12, 13 AIME"
            />

            <Entry title="5x AIME Qualifier" date="2022–26" />

            <Entry title="USA Computing Olympiad Gold" date="2023" />
          </div>
        </section>

        <section className={styles.sectionLarge}>
          <h2 className={styles.sectionTitleLarge}>Projects</h2>

          <div className={styles.entryList}>
            {projects.map(project => (
              <Entry
                key={project.title}
                title={project.title}
                date={project.date}
                description={project.description}
                links={project.links}
              />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
