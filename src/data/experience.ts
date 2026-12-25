export interface ExperienceEntry {
  id: string;
  kind: 'Hackathon' | 'Event' | 'Virtual Internship' | 'Editable Entry';
  period: string;
  title: string;
  organization: string;
  description: string;
  highlight?: string;
}

// Keep professional employment honest — only verified hackathons, events, and virtual internships.
export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'svpec-hackathon',
    kind: 'Hackathon',
    period: 'Hackathon',
    title: '24-Hour Hackathon Participant',
    organization: 'SVPEC',
    description:
      'Participated in a 24-hour hackathon, collaborating with a team to design and develop technology-based solutions under tight time constraints.',
  },
  {
    id: 'strides-event',
    kind: 'Event',
    period: 'College Technical Event',
    title: 'Strides Technical Event',
    organization: 'Pragati Engineering College',
    description:
      "Participated in the college technical event's video editing challenge, combining visual storytelling with audience engagement.",
    highlight: 'Secured 2nd Place based on social media views',
  },
  {
    id: 'agnisanket-hackathon',
    kind: 'Hackathon',
    period: 'Hackathon Project',
    title: 'Hackathon Project Experience — AgniSanket',
    organization: 'Team Hackathon Initiative',
    description:
      'Collaborative hackathon project focused on rapid prototyping and practical software problem-solving. Additional role and outcome details will be added soon.',
  },
  {
    id: 'ai-sustainability-internship',
    kind: 'Virtual Internship',
    period: 'May – July 2025',
    title: 'AI for Sustainability Virtual Internship',
    organization: '1M1B & IBM SkillsBuild',
    description:
      'Applied artificial intelligence concepts to analyze and explore predictive models for environmental data metrics.',
  },
  {
    id: 'servicenow-internship',
    kind: 'Virtual Internship',
    period: 'May – July 2025',
    title: 'ServiceNow Virtual Internship Program',
    organization: 'ServiceNow',
    description:
      'Configured ITSM modules and explored automated enterprise cloud workflows on the ServiceNow platform.',
  },
  {
    id: 'quantum-aws-cohort',
    kind: 'Virtual Internship',
    period: 'May – July 2025',
    title: 'Quantum Computing & AWS Cloud Cohort',
    organization: 'CSC India / AWS',
    description:
      'Studied core quantum algorithms and explored AWS cloud infrastructure for hosting scalable web applications.',
  },
];
