import type { EntryLink } from './Entry';

export type Project = {
  title: string;
  description: string;
  links: EntryLink[];
};

export const projects: Project[] = [
  {
    title: 'Walkthru',
    description: 'Knowledge check for code you ship ($1K winner at NY Tech Week)',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/Walkthru' },
    ],
  },
  {
    title: 'Eidola',
    description: 'Multimodal knowledge base for your life',
    links: [
      { label: 'Website', href: 'https://eidola.me' },
    ],
  },
  {
    title: 'Alumhub',
    description: 'Student-alumni social networking platform',
    links: [
      { label: 'Website', href: 'https://thealumhub.com' },
    ],
  },
  {
    title: 'PaperTrail',
    description: 'Research assistant for scientific literature',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/PaperTrail' },
    ],
  },
  {
    title: 'Rewind',
    description: 'Quantitative trading research platform',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/Rewind' },
    ],
  },
  {
    title: 'AUDIT',
    description: 'Vulnerability scanner for codebases',
    links: [
      { label: 'Source', href: 'https://github.com/andrewzagula/AUDIT' },
    ],
  },
];
