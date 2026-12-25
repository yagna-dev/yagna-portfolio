import type { ProjectItem, ProjectCategory } from '../data/projects';
import type { CertificationItem, CertificationDomain } from '../data/certifications';

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory | 'All',
  query = '',
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      project.title,
      project.subtitle,
      project.description,
      project.problemSolved,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterCertifications(
  items: readonly CertificationItem[],
  domain: CertificationDomain | 'All',
): CertificationItem[] {
  if (domain === 'All') return [...items];
  return items.filter((item) => item.domain === domain);
}

export function isValidExternalUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function resolveActiveSectionId(
  sectionOffsets: ReadonlyArray<{ id: string; top: number }>,
  scrollY: number,
  offsetThreshold = 140,
): string {
  if (sectionOffsets.length === 0) return 'home';
  const target = scrollY + offsetThreshold;
  let current = sectionOffsets[0].id;
  for (const section of sectionOffsets) {
    if (section.top <= target) {
      current = section.id;
    } else {
      break;
    }
  }
  return current;
}
