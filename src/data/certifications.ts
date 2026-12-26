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
  description?: string;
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
    completionDate: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/1A024TWMrXy5onV6zHV5oG6owymy-128k/view?usp=drivesdk',
    certificateImageUrl: null,
  },
  {
    id: 'ey-ms-ai-passport',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    domain: 'AI & Data',
    completionDate: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/1-vEdGJB_X2f1QvORiU9TNnkeF4_OM1RU/view?usp=drivesdk',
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
    description:
      'Completed a structured virtual internship with 1M1B and IBM SkillsBuild focused on AI, data concepts, and practical problem-solving.',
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
    description:
      'Explored cloud workflow automation, enterprise platform fundamentals, and guided hands-on modules through ServiceNow.',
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
    description:
      'Completed a virtual internship program introducing quantum computing fundamentals under APSCHE and CSC India.',
    credentialUrl:
      'https://drive.google.com/file/d/1h62Av6MwOtzrJ4iFP8WB8gqYKDqaeeCg/view?usp=drivesdk',
    certificateImageUrl: null,
  },
];
