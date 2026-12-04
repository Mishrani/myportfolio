import type { ExperienceEntry } from '../types/portfolio';

export const experience: ExperienceEntry[] = [
  {
    id: 'dassault-systemes',
    company: 'Dassault Systèmes',
    location: 'Bengaluru',
    role: 'Research and Development Engineer',
    tenure: 'Present',
    projectDetails:
      'Frontend engineering across Protocol Optimisation and Performance Analytics. Independently own end-to-end frontend features, contribute through code reviews, and improve existing implementations through component refactoring, duplicate-logic removal, performance work, and test implementation. Scenario Comparison is one feature within Protocol Optimisation rather than a separate product.',
    stack: [
      'JavaScript',
      'TypeScript',
      'React',
      'Jest',
      'React Testing Library',
    ],
  },
  {
    id: 'capgemini-ge-digital',
    company: 'Capgemini / GE Digital',
    role: 'Frontend Engineering',
    tenure: 'Previous experience',
    projectDetails:
      'Worked in the GE Digital industrial plant-inspection application context using React. The implementation work used React Redux for application state and styled-components for component styling.',
    stack: ['React', 'React Redux', 'styled-components'],
  },
  {
    id: 'broadridge-bridgenet-ps',
    company: 'Broadridge / Bridgenet PS',
    role: 'Software Engineering',
    tenure: 'Previous experience',
    projectDetails:
      'Previous software engineering experience with Broadridge / Bridgenet PS. Product details, dates, and project-specific technical scope are not included until they are verified for public presentation.',
  },
];
