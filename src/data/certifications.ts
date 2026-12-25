export type CertificationDomain =
  | 'AI & Data'
  | 'Cloud & Platform'
  | 'Security'
  | 'Programming & Design';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: CertificationDomain;
  // Leave null where date or verification link is not yet uploaded — never fabricate.
  completionDate: string | null;
  credentialUrl: string | null;
  certificateImageUrl: string | null;
}

export const certificationDomains: ReadonlyArray<CertificationDomain | 'All'> = [
  'All',
  'AI & Data',
  'Cloud & Platform',
  'Security',
  'Programming & Design',
];

export const certificationsData: CertificationItem[] = [
  {
    id: 'salesforce-pd1',
    title: 'Salesforce Platform Developer I',
    issuer: 'Salesforce',
    domain: 'Cloud & Platform',
    completionDate: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/1LcAeeARveVlBcz-RKdCGFyCPrpxG9rRU/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'alteryx-advanced',
    title: 'Alteryx Designer Advanced Certification',
    issuer: 'Alteryx',
    domain: 'AI & Data',
    completionDate: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/1aqY3KmjUlE0bWabwAdjnFR5jGre2hAfr/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'microsoft-fabric-data-engineer',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    domain: 'AI & Data',
    completionDate: null,
    credentialUrl:
      'https://drive.google.com/file/d/1A024TWMrXy5onV6zHV5oG6owymy-128k/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'ey-ms-ai-passport',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    domain: 'AI & Data',
    completionDate: null,
    credentialUrl:
      'https://drive.google.com/file/d/1-vEdGJB_X2f1QvORiU9TNnkeF4_OM1RU/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'nptel-python-ds',
    title: 'NPTEL – Python for Data Science',
    issuer: 'NPTEL',
    domain: 'AI & Data',
    completionDate: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1RHK77jgwBBZuz_9f6ezIPaIgRvudyvRf/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'futureprime-llm',
    title: 'FutureSkills Prime – LLM for Young Developers',
    issuer: 'FutureSkills Prime',
    domain: 'AI & Data',
    completionDate: null,
    credentialUrl:
      'https://drive.google.com/file/d/13HPuOk-9ubh7TCurdbHdHkxWrNQPVp8z/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'nasscom-rdbms',
    title: 'Nasscom RDBMS for Data Science',
    issuer: 'FutureSkills Prime',
    domain: 'AI & Data',
    completionDate: '2026',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'aws-cloud-cohort',
    title: 'AWS Cloud Computing Cohort',
    issuer: 'AWS / CSC India',
    domain: 'Cloud & Platform',
    completionDate: 'May – July 2025',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'learntube-pps',
    title: 'Programming and Problem Solving',
    issuer: 'LearnTube.ai',
    domain: 'Programming & Design',
    completionDate: '2025',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'ibm-getting-started-cyber',
    title: 'Getting Started With Cybersecurity',
    issuer: 'IBM',
    domain: 'Security',
    completionDate: '2026',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'ibm-design-thinking',
    title: 'IBM Enterprise Design Thinking Practitioner',
    issuer: 'IBM',
    domain: 'Programming & Design',
    completionDate: null,
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Cisco Introduction to Cybersecurity',
    issuer: 'Cisco',
    domain: 'Security',
    completionDate: null,
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'hp-ai-beginners',
    title: 'HP AI for Beginners',
    issuer: 'HP',
    domain: 'AI & Data',
    completionDate: null,
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'aws-ml-foundations',
    title: 'AWS Academy Graduate – Machine Learning Foundations',
    issuer: 'AWS Academy',
    domain: 'Cloud & Platform',
    completionDate: null,
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'cisco-modern-ai',
    title: 'Cisco Introduction to Modern AI',
    issuer: 'Cisco',
    domain: 'AI & Data',
    completionDate: null,
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'nptel-privacy-security-social-media',
    title: 'NPTEL – Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    domain: 'Security',
    completionDate: null,
    credentialUrl:
      'https://drive.google.com/file/d/1FB7FlTLLn9YEQspXVUlpr7C-4k_HwPES/view?usp=drivesdk',
    certificateImageUrl: null,
  },
];

export const virtualInternshipsData: CertificationItem[] = [
  {
    id: 'ibm-1m1b-sustainability',
    title: 'IBM & 1M1B Virtual Internship',
    issuer: '1M1B & IBM SkillsBuild',
    domain: 'AI & Data',
    completionDate: 'May – July 2025',
    credentialUrl:
      'https://drive.google.com/file/d/1stV8MwO0rCTlC7fipg5K6B7vYQ8T0lp1/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'servicenow-internship',
    title: 'ServiceNow Virtual Internship',
    issuer: 'ServiceNow',
    domain: 'Cloud & Platform',
    completionDate: 'May – July 2025',
    credentialUrl:
      'https://drive.google.com/file/d/1LXIC4b24li3DPEv0q4sk795BSNFgwFRy/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'csc-india-quantum-computing',
    title: 'Virtual Internship in Quantum Computing',
    issuer: 'CSC India (Council for Skills and Competencies) under APSCHE',
    domain: 'Cloud & Platform',
    completionDate: 'May – July 2025',
    credentialUrl:
      'https://drive.google.com/file/d/1h62Av6MwOtzrJ4iFP8WB8gqYKDqaeeCg/view?usp=drivesdk',
    certificateImageUrl: null,
  },
];
