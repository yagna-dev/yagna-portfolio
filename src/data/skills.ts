export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

// No fake percentage ratings. Update items or add notes honestly as skills evolve.
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core syntax, logic building and algorithmic problem solving.',
    items: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C++' },
      { name: 'C' },
      { name: 'JavaScript (ES6+)' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    summary: 'Building responsive, accessible interfaces and interactive flows.',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'React.js', note: 'Learning' },
      { name: 'DOM Manipulation' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Structured data modeling, relational queries and fundamentals.',
    items: [{ name: 'SQL' }, { name: 'RDBMS' }],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    summary: 'Foundational principles applied across projects and hackathons.',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Problem Solving' },
      { name: 'Operating Systems' },
      { name: 'Database Fundamentals' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    summary: 'Everyday environment for versioning, prototyping and cloud learning.',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Google AI Studio' },
      { name: 'Salesforce Dev Console' },
      { name: 'Alteryx Designer' },
    ],
  },
];
