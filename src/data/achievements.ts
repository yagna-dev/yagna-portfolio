export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CodingProfileItem {
  id: 'leetcode' | 'github' | 'linkedin';
  platform: string;
  handle: string;
  description: string;
  // Leave null until actual profile URL is provided
  profileUrl: string | null;
  ctaLabel: string;
  // Editable slots for manually updated facts (never display fake numbers)
  highlights: Array<{ label: string; value: string }>;
}

export const achievementsData: AchievementItem[] = [
  {
    id: 'kiet-1m1b-ibm-1st',
    index: '01',
    title: '1st Place — KIET × 1M1B with IBM Hackathon',
    subtitle: 'Hackathon Winner',
    description:
      'Won first place in the KIET × 1M1B with IBM hackathon for building an impactful, practical technology solution.',
  },
  {
    id: 'strides-2nd',
    index: '02',
    title: '2nd Place — Strides Technical Event',
    subtitle: 'Video Editing Challenge',
    description:
      'Secured second place in the college technical event video editing challenge based on social media views.',
  },
  {
    id: 'svpec-hackathon',
    index: '03',
    title: '24-Hour Hackathon Participant',
    subtitle: 'SVPEC',
    description:
      'Collaborated with a team during an intensive 24-hour hackathon to prototype practical technology solutions.',
  },
  {
    id: 'leetcode-100',
    index: '04',
    title: 'LeetCode — 100 Days Badge 2026',
    subtitle: 'Problem-Solving Consistency',
    description:
      'Maintained consistency in coding practice, algorithmic thinking and daily problem-solving throughout 2026.',
  },
];

export const codingProfilesData: CodingProfileItem[] = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'leetcode.com/u/24A31A05IB',
    description:
      'Practicing Data Structures and Algorithms consistently to strengthen problem-solving fundamentals.',
    profileUrl: 'https://leetcode.com/u/24A31A05IB/',
    ctaLabel: 'Visit LeetCode',
    highlights: [
      { label: 'Milestone', value: '100 Days Badge 2026' },
      { label: 'Focus', value: 'Data Structures & Algorithms' },
    ],
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'github.com/yagna-dev',
    description:
      'Source code, React experiments, hackathon prototypes and ongoing learning repositories.',
    profileUrl: 'https://github.com/yagna-dev',
    ctaLabel: 'Visit GitHub',
    highlights: [
      { label: 'Username', value: '@yagna-dev' },
      { label: 'Focus', value: 'Web Apps · DSA · AI' },
    ],
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'linkedin.com/in/yagnanarayna',
    description:
      'Academic milestones, virtual internships, certifications and open networking for internship roles.',
    profileUrl: 'https://www.linkedin.com/in/yagnanarayna/',
    ctaLabel: 'Connect on LinkedIn',
    highlights: [
      { label: 'Status', value: 'Open to Internships' },
      { label: 'Location', value: 'Andhra Pradesh, India' },
    ],
  },
];
