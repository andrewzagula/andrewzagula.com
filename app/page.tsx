'use client';

import { Fragment, useEffect, useState, type MouseEvent } from 'react';
import { TypeAnimation } from 'react-type-animation';
import Entry from './Entry';
import { CaltechLogo, FristLogo } from './logos';
import styles from './page.module.css';
import { projects } from './projects';

type Theme = 'light' | 'dark';

const socialLinks = [
  { label: 'Email', href: 'mailto:andrewzagula800@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/andrewzagula' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrewzagula/' },
  { label: 'X', href: 'https://x.com/andrewzagula' },
];

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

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

  useEffect(() => applyTheme(theme), [theme]);

  // Keep following the OS until the visitor picks a theme themselves.
  useEffect(() => {
    if (choseExplicitly) return;

    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setTheme(query.matches ? 'dark' : 'light');

    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [choseExplicitly]);

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('theme', nextTheme);
    setChoseExplicitly(true);

    // Without the reveal, the colors simply cross-fade.
    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTheme(nextTheme);
      return;
    }

    // Tell the reveal in globals.css where the button is, and how far it is
    // to the farthest corner of the window.
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const { style } = document.documentElement;
    style.setProperty('--theme-reveal-x', `${x}px`);
    style.setProperty('--theme-reveal-y', `${y}px`);
    style.setProperty('--theme-reveal-radius', `${radius}px`);

    // The page has to be in its new colors by the time this callback returns,
    // so set them directly rather than waiting for React to render.
    const transition = document.startViewTransition(() => {
      applyTheme(nextTheme);
      setTheme(nextTheme);
    });
    // Rejects if the browser skips the animation (say, because the window is
    // being resized). The theme still changes, so there's nothing to do.
    transition.ready.catch(() => {});
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <section className={styles.heroSection}>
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
          <p className={styles.heroIntro}>
            I&apos;m a freshman at{' '}
            <span className={`${styles.brand} ${styles.caltech}`}>
              <CaltechLogo className={styles.brandLogo} />
              Caltech
            </span>{' '}
            and a member of technical staff at{' '}
            <span className={`${styles.brand} ${styles.frist}`}>
              <FristLogo className={styles.brandLogo} />
              Frist
            </span>
            . I&apos;m interested in data infrastructure, post-training, and interpretability.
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
                { label: 'Site', href: 'https://frist.ai' },
              ]}
            />

            <Entry
              title="Software Engineer Intern, FinalDose"
              date="Aug – Oct 2026"
              description="Programmable cancer elimination (YC P26)"
              links={[
                { label: 'Site', href: 'https://www.finaldose.ai/' },
              ]}
            />

            <Entry
              title="Software Engineer Intern, Terranox AI"
              date="Jun – Aug 2026"
              description="AI-powered uranium discovery (YC W26)"
              links={[
                { label: 'Site', href: 'https://terranox.ai/' },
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

        <footer className={styles.socials}>
          <div>
            {socialLinks.map(({ label, href }, index) => (
              <Fragment key={label}>
                {index > 0 && <span className={styles.socialSeparator} aria-hidden="true">/</span>}
                <a
                  href={href}
                  className={styles.socialLink}
                  {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {label}
                </a>
              </Fragment>
            ))}
          </div>
          {/* Named for the theme it switches to. Both names are rendered and
              swapped by CSS so the button is already correct on the first
              paint, before React hydrates. */}
          <button type="button" className={styles.themeToggle} onClick={toggleTheme}>
            <span className={styles.srOnly}>Switch to </span>
            <span className={styles.lightOnly}>Dark</span>
            <span className={styles.darkOnly}>Light</span>
            <span className={styles.srOnly}> mode</span>
          </button>
        </footer>
      </div>
    </main>
  );
}
