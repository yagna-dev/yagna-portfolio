export type ProjectCategory = 'Web Application' | 'AI & Security' | 'Interactive';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  status: string;
  featured: boolean;
  description: string;
  problemSolved: string;
  highlights: string[];
  stack: string[];
  // Leave null until actual repository or deployment URL is ready — never fabricate URLs.
  githubUrl: string | null;
  liveDemoUrl: string | null;
  apkDownloadUrl?: string | null;
  screenshotUrl: string | null;
  visualMotif: 'trinetra' | 'network' | 'grid' | 'snake' | 'shield' | 'campus' | 'filter';
}

export const projectCategories: ReadonlyArray<ProjectCategory | 'All'> = [
  'All',
  'Web Application',
  'AI & Security',
  'Interactive',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'trinetra-ai',
    index: '01',
    title: 'Trinetra AI',
    subtitle: 'Real-Time AI Scam Detection',
    year: 'Hackathon',
    category: 'AI & Security',
    status: '8-Hour Team Hackathon Project (Completed)',
    featured: true,
    description:
      'A real-time AI scam-detection application built in Google AI Studio during an 8-hour team hackathon that automatically classifies incoming messages, supports screenshot uploads for analysis, and triggers a distinct alert sound for high-risk threats.',
    problemSolved:
      'Helps users quickly identify phishing attempts, fraudulent messages, and online scams in real time before clicking malicious links or sharing sensitive information.',
    highlights: [
      'Built collaboratively during an 8-hour team hackathon in Google AI Studio.',
      'Automatically classifies incoming messages in real time to flag phishing attempts and suspicious content.',
      'Supports screenshot uploads for analysis powered by Gemini AI and triggers a distinct alert sound for high-risk threats.',
    ],
    stack: [
      'Google AI Studio',
      'Gemini AI',
      'React.js',
      'JavaScript',
      'Real-Time Classification',
    ],
    githubUrl: 'https://github.com/yagna-dev/TRINETRA-AI',
    liveDemoUrl: null,
    apkDownloadUrl:
      'https://github.com/yagna-dev/TRINETRA-AI/releases/download/v1.0.0/Trinetra.AI.1.apk',
    screenshotUrl: null,
    visualMotif: 'trinetra',
  },
  {
    id: 'ai-snake-game',
    index: '02',
    title: 'AI Snake Game',
    subtitle: 'Interactive Logic & Game State',
    year: '2025',
    category: 'Interactive',
    status: 'Built Project',
    featured: false,
    description:
      'An interactive Snake Game project exploring game development logic, collision handling and AI-related pathfinding concepts.',
    problemSolved:
      'Exploring real-time state updates, collision detection math and game loop responsiveness in the browser.',
    highlights: [
      'Developed real-time collision detection logic and automated score tracking.',
      'Utilized modular component architecture and React state management for fluid gameplay.',
    ],
    stack: ['React.js', 'JavaScript', 'Game Logic'],
    githubUrl: 'https://github.com/yagna-dev/AI-generated-Snake-game-with-React',
    liveDemoUrl: 'https://ai-generated-snake-game-with-react-ten-puce.vercel.app/',
    screenshotUrl: null,
    visualMotif: 'snake',
  },
  {
    id: 'skillswap',
    index: '03',
    title: 'SkillSwap',
    subtitle: 'Student Skill Exchange Platform',
    year: '2025',
    category: 'Web Application',
    status: 'Built Project',
    featured: true,
    description:
      'A student-focused skill-sharing platform designed to help students exchange knowledge, discover learning opportunities and connect with peers.',
    problemSolved:
      'College students often have complementary skills they want to teach or learn, but lack a simple peer-to-peer space to match by domain interests.',
    highlights: [
      'Architected a collaborative peer-to-peer web application facilitating technical skill sharing among college students.',
      'Integrated dynamic search indexing and tag-based filtering to match users by domain interests.',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/yagna-dev/SkillSwap-Student-Skill-Exchange',
    liveDemoUrl: 'https://skill-swap-student-skill-exchange.vercel.app/',
    screenshotUrl: null,
    visualMotif: 'network',
  },
  {
    id: 'placement-eligibility-filter',
    index: '04',
    title: 'Placement Eligibility Filter',
    subtitle: 'Academic Benchmark Screening Tool',
    year: '2025',
    category: 'Web Application',
    status: 'Built Project',
    featured: false,
    description:
      'A dynamic filtering web tool engineered to evaluate student eligibility against customizable academic benchmarks and placement criteria.',
    problemSolved:
      'Manual screening of student academic records against multi-condition placement rules is slow and error-prone.',
    highlights: [
      'Implemented multi-criteria logical filters in React state to streamline placement evaluation workflows.',
      'Designed a responsive UI delivering clear interaction across desktop and mobile devices.',
    ],
    stack: ['React.js', 'JavaScript', 'Responsive UI'],
    githubUrl: 'https://github.com/yagna-dev/placement-eligibility-filter-',
    liveDemoUrl: 'https://placement-eligibility-filter.vercel.app',
    screenshotUrl: null,
    visualMotif: 'filter',
  },
];
