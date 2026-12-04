import type { ProfileData } from '../types/portfolio';

export const profile: ProfileData = {
  name: 'Nitesh Kumar Mishra',
  shortName: 'Nitesh K. Mishra',
  role: 'Research and Development Engineer',
  company: 'Dassault Systèmes',
  location: 'Bengaluru, India',
  origin: 'Odisha, India',
  headline:
    'Frontend engineer building maintainable, testable enterprise applications.',
  intro:
    'I am a frontend-focused engineer with approximately 7 years of frontend experience and 9 years across software engineering. At Dassault Systèmes, I work across Protocol Optimisation and Performance Analytics, with end-to-end ownership of frontend features and a focus on maintainable implementation, testing, performance, and code quality.',
  about: [
    'Over 9 years of software engineering experience have shaped a practical approach to frontend development: understand the feature, protect the existing system, and deliver code that remains straightforward to test and maintain.',
    'My recent work includes owning frontend features end-to-end, reviewing code, refactoring components, reducing duplicate logic, improving performance, and strengthening test coverage. I work comfortably across React and TypeScript and care about clear implementation decisions and dependable delivery.',
  ],
  stack: [
    {
      area: 'Frontend',
      tools: 'JavaScript, TypeScript, HTML, CSS, React, Next.js',
    },
    {
      area: 'React Ecosystem',
      tools: 'React Redux, styled-components',
    },
    {
      area: 'Quality & Delivery',
      tools: 'Jest, Enzyme, React Testing Library, GitHub Actions',
    },
  ],
  nav: [
    {
      id: 'experience',
      label: 'Service History',
      href: '#experience',
      shortcut: '1',
    },
    {
      id: 'projects',
      label: 'Personal Projects',
      href: '#projects',
      shortcut: '2',
    },
    { id: 'about', label: 'About', href: '#about', shortcut: '3' },
    { id: 'contact', label: 'Contact', href: '#contact', shortcut: '4' },
  ],
  contactLead:
    'Interested in frontend engineering, enterprise applications, or engineering collaboration? Public contact links will be added here when confirmed.',
  contacts: [],
};
