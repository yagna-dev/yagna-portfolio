import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm, sanitizeContactPayload } from './contactValidation';
import {
  filterProjects,
  filterCertifications,
  isValidExternalUrl,
  resolveActiveSectionId,
} from './portfolioFilters';
import { projectsData } from '../data/projects';
import { certificationsData } from '../data/certifications';

test('sanitizeContactPayload trims fields and collapses extra whitespace', () => {
  const result = sanitizeContactPayload({
    name: '  Bitra   Yagna  ',
    email: '  test@example.com  ',
    subject: '  Internship   Inquiry ',
    message: '  Hello, reaching out about a software role.  ',
  });
  assert.equal(result.name, 'Bitra Yagna');
  assert.equal(result.email, 'test@example.com');
  assert.equal(result.subject, 'Internship Inquiry');
  assert.equal(result.message, 'Hello, reaching out about a software role.');
});

test('validateContactForm rejects empty or invalid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);
});

test('validateContactForm accepts valid submissions', () => {
  const valid = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya.rao@company.com',
    subject: 'Summer Internship Opportunity',
    message: 'We reviewed your portfolio and would like to schedule a conversation.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterProjects filters by category and search query', () => {
  assert.equal(filterProjects(projectsData, 'All').length, projectsData.length);
  const aiProjects = filterProjects(projectsData, 'AI & Security');
  assert.equal(aiProjects.length, 1);
  assert.ok(aiProjects.every((p) => p.category === 'AI & Security'));

  const searched = filterProjects(projectsData, 'All', 'skillswap');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'skillswap');

  assert.deepEqual(
    projectsData.map((p) => [p.index, p.id]),
    [
      ['01', 'trinetra-ai'],
      ['02', 'ai-snake-game'],
      ['03', 'skillswap'],
      ['04', 'placement-eligibility-filter'],
    ],
  );
  assert.equal(projectsData[0].status, '8-Hour Team Hackathon Project (Completed)');
  assert.equal(projectsData.some((p) => p.id === 'student-management-system'), false);
  assert.equal(projectsData.some((p) => p.id === 'campus-intelligence'), false);
  assert.equal(projectsData.some((p) => p.id === 'scamshield'), false);
  const trinetraSearch = filterProjects(projectsData, 'AI & Security', 'trinetra');
  assert.equal(trinetraSearch.length, 1);
  assert.equal(trinetraSearch[0].title, 'Trinetra AI');
});

test('filterCertifications returns domain subsets cleanly', () => {
  assert.equal(certificationsData.length, 4);
  assert.equal(filterCertifications(certificationsData, 'All').length, 4);
  const cloudCerts = filterCertifications(certificationsData, 'Cloud & Platform');
  assert.equal(cloudCerts.length, 1);
  assert.ok(cloudCerts.every((c) => c.domain === 'Cloud & Platform'));
  const aiCerts = filterCertifications(certificationsData, 'AI & Data');
  assert.equal(aiCerts.length, 3);
  assert.ok(aiCerts.every((c) => c.domain === 'AI & Data'));
});

test('isValidExternalUrl rejects unsafe or blank links', () => {
  assert.equal(isValidExternalUrl('https://github.com/yagna-dev'), true);
  assert.equal(isValidExternalUrl('http://example.com'), true);
  assert.equal(isValidExternalUrl('javascript:alert(1)'), false);
  assert.equal(isValidExternalUrl(''), false);
  assert.equal(isValidExternalUrl(null), false);
});

test('resolveActiveSectionId picks current section based on scroll position', () => {
  const sections = [
    { id: 'home', top: 0 },
    { id: 'about', top: 820 },
    { id: 'skills', top: 1580 },
    { id: 'projects', top: 2400 },
  ];
  assert.equal(resolveActiveSectionId(sections, 0), 'home');
  assert.equal(resolveActiveSectionId(sections, 700), 'about');
  assert.equal(resolveActiveSectionId(sections, 1500), 'skills');
  assert.equal(resolveActiveSectionId(sections, 2800), 'projects');
});
