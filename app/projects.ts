import type { EntryLink } from './Entry';

export type Project = {
  title: string;
  date?: string;
  description: string;
  links: EntryLink[];
};

export const projects: Project[] = [
  {
    title: 'Walkthru',
    date: '2026',
    description: 'Knowledge check for code you ship ($1K winner at NY Tech Week)',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/Walkthru' },
    ],
  },
  {
    title: 'Eidola',
    date: '2026',
    description: 'Multimodal knowledge base for your life',
    links: [
      { label: 'Website', href: 'https://eidola.me' },
    ],
  },
  {
    title: 'Alumhub',
    date: '2025',
    description: 'Student-alumni social networking platform',
    links: [
      { label: 'Website', href: 'https://thealumhub.com' },
    ],
  },
  {
    title: 'PaperTrail',
    date: '2026',
    description: 'Research assistant for scientific literature',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/PaperTrail' },
    ],
  },
  {
    title: 'Rewind',
    date: '2026',
    description: 'Quantitative trading research platform',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/Rewind' },
    ],
  },
  {
    title: 'AUDIT',
    date: '2026',
    description: 'Vulnerability scanner for codebases',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/AUDIT' },
    ],
  },
];
