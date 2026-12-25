export interface EducationEntry {
  id: string;
  degree: string;
  branch: string;
  institution: string;
  period: string;
  status: string;
  scoreLabel: string;
  scoreValue: string;
  description: string;
  isCurrent: boolean;
}

export const educationEntries: EducationEntry[] = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology',
    branch: 'Computer Science and Engineering',
    institution: 'Pragati Engineering College (Autonomous)',
    period: '2024 – 2028',
    status: 'Currently Pursuing — 3rd Year',
    scoreLabel: 'Current CGPA',
    scoreValue: '8.38 / 10',
    description:
      'Building a strong foundation in computer science, programming, software development and problem-solving.',
    isCurrent: true,
  },
  {
    id: 'intermediate-cbse',
    degree: 'Intermediate (CBSE)',
    branch: 'Higher Secondary Education',
    institution: 'Kendriya Vidyalaya',
    period: '2022 – 2024',
    status: 'Completed',
    scoreLabel: 'Score',
    scoreValue: '84.0%',
    description:
      'Completed senior secondary education with a strong academic foundation in mathematics, science and analytical reasoning.',
    isCurrent: false,
  },
];
