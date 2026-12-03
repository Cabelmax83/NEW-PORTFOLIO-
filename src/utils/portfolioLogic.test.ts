import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDemoToProject,
  buildSiteGeneralPayload,
  buildSiteProjectsPayload,
  detectSwipeDirection,
  filterProjects,
  formatEmbedUrl,
  isAuthorizedAdminEmail,
  mergeRemoteSiteContent,
  removeDemoFromProject,
  reorderDemos,
  sanitizeSiteContentForFirestore,
  validateContactForm,
  validateDemoInput,
} from './portfolioLogic';
import { DEFAULT_SITE_CONTENT } from '../data/portfolioData';
import {
  LOCALIZED_SITE_CONTENT,
  SUPPORTED_LANGUAGES,
  UI_STRINGS,
} from '../data/translations';
import type { DemoMediaItem, ProjectItem } from '../types/portfolio';

const sampleDemos: DemoMediaItem[] = [
  {
    id: 'd1',
    kind: 'interactive',
    title: 'Pipeline Simulator',
    caption: 'Interactive routing demo',
    sandboxId: 'autosort',
    createdAt: '2026-10-01',
  },
  {
    id: 'd2',
    kind: 'image',
    title: 'Architecture View',
    caption: 'System diagram',
    url: '/src/assets/images/sample.jpg',
    createdAt: '2026-10-02',
  },
];

const sampleProjects: ProjectItem[] = [
  {
    id: 'p1',
    title: 'NexFlow Automate Prototype',
    category: 'Process Automation',
    year: '2026',
    summary: 'Automated lead routing and classification',
    framingLine: 'Prototype → Intake → Processing → Output',
    description: 'Full prototype description',
    stack: ['n8n', 'Python'],
    demos: sampleDemos,
  },
  {
    id: 'p2',
    title: 'NexFlow Systems Prototype',
    category: 'Custom AI Systems',
    year: '2026',
    summary: 'Multi-agent orchestration architecture',
    framingLine: 'Prototype → Planner → Tools → Guardrails',
    description: 'Custom multi-agent system',
    stack: ['Python', 'APIs'],
    demos: [],
  },
];

test('isAuthorizedAdminEmail verifies exact admin email and emailVerified flag', () => {
  assert.equal(isAuthorizedAdminEmail('maxencecabellan@gmail.com', true, 'maxencecabellan@gmail.com'), true);
  assert.equal(isAuthorizedAdminEmail('MAXENCECABELLAN@gmail.com', true, 'maxencecabellan@gmail.com'), true);
  assert.equal(isAuthorizedAdminEmail('maxencecabellan@gmail.com', false, 'maxencecabellan@gmail.com'), false);
  assert.equal(isAuthorizedAdminEmail('visitor@gmail.com', true, 'maxencecabellan@gmail.com'), false);
  assert.equal(isAuthorizedAdminEmail(null, true, 'maxencecabellan@gmail.com'), false);
});

test('mergeRemoteSiteContent merges partial Firestore payloads safely over defaults', () => {
  const merged = mergeRemoteSiteContent(
    DEFAULT_SITE_CONTENT,
    {
      hero: { headline: 'Custom Hero Headline' },
      site: { brandName: 'NexFlow Studio' },
    },
    {
      projects: sampleProjects,
    },
  );
  assert.equal(merged.hero.headline, 'Custom Hero Headline');
  assert.equal(merged.hero.primaryCtaLabel, DEFAULT_SITE_CONTENT.hero.primaryCtaLabel);
  assert.equal(merged.site.brandName, 'NexFlow Studio');
  assert.equal(merged.projects.length, 2);
  assert.equal(merged.services.packages.length, DEFAULT_SITE_CONTENT.services.packages.length);
});

test('buildSiteGeneralPayload and buildSiteProjectsPayload clamp oversized strings and arrays', () => {
  const oversized = structuredClone(DEFAULT_SITE_CONTENT);
  oversized.hero.headline = 'A'.repeat(600);
  const sanitized = sanitizeSiteContentForFirestore(oversized);
  assert.equal(sanitized.hero.headline.length, 300);

  const generalPayload = buildSiteGeneralPayload(oversized, 'uid-admin-123');
  assert.equal(generalPayload.updatedBy, 'uid-admin-123');
  assert.equal(generalPayload.hero.headline.length, 300);

  const projectsPayload = buildSiteProjectsPayload(oversized, 'uid-admin-123');
  assert.equal(projectsPayload.updatedBy, 'uid-admin-123');
  assert.equal(projectsPayload.projects.length, DEFAULT_SITE_CONTENT.projects.length);
});

test('filterProjects filters by category and search query', () => {
  assert.equal(filterProjects(sampleProjects, 'All').length, 2);
  assert.equal(filterProjects(sampleProjects, 'Custom AI Systems').length, 1);
  assert.equal(filterProjects(sampleProjects, 'All', 'n8n').length, 1);
  assert.equal(filterProjects(sampleProjects, 'AI Assistants & RAG').length, 0);
});

test('addDemoToProject and removeDemoFromProject mutate immutably', () => {
  const extra: DemoMediaItem = {
    id: 'd3',
    kind: 'video',
    title: 'Walkthrough video',
    caption: 'End-to-end flow',
    url: 'https://example.com/demo.mp4',
    createdAt: '2026-11-01',
  };
  const added = addDemoToProject(sampleProjects, 'p2', extra);
  assert.equal(added[1].demos.length, 1);
  assert.equal(sampleProjects[1].demos.length, 0);

  const removed = removeDemoFromProject(added, 'p2', 'd3');
  assert.equal(removed[1].demos.length, 0);
});

test('reorderDemos moves items safely', () => {
  const reordered = reorderDemos(sampleDemos, 0, 1);
  assert.equal(reordered[0].id, 'd2');
  assert.equal(reordered[1].id, 'd1');
  assert.equal(reorderDemos(sampleDemos, -1, 1)[0].id, 'd1');
});

test('formatEmbedUrl transforms YouTube URLs and blocks unsafe schemes', () => {
  assert.equal(
    formatEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  );
  assert.equal(
    formatEmbedUrl('https://youtu.be/abc123'),
    'https://www.youtube.com/embed/abc123',
  );
  assert.equal(formatEmbedUrl('javascript:alert(1)'), '');
});

test('validateDemoInput validates title and source requirements', () => {
  assert.equal(
    validateDemoInput({ title: '', caption: '', kind: 'image', url: '' }).valid,
    false,
  );
  assert.equal(
    validateDemoInput({
      title: 'UI Capture',
      caption: 'Dark mode',
      kind: 'image',
      url: 'javascript:bad()',
    }).valid,
    false,
  );
  assert.equal(
    validateDemoInput({
      title: 'UI Capture',
      caption: 'Dark mode',
      kind: 'image',
      hasUploadedFile: true,
    }).valid,
    true,
  );
});

test('validateContactForm detects empty or invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'M',
    email: 'not-an-email',
    subject: '',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Alex Morgan',
    email: 'alex@company.com',
    subject: 'NexFlow Intelligence Inquiry',
    message: 'Hello NexFlow team, we want to automate our internal support knowledge base.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('detectSwipeDirection recognizes left, right, down, and ignores small jitter', () => {
  assert.equal(detectSwipeDirection(200, 100, 120, 105), 'left');
  assert.equal(detectSwipeDirection(100, 100, 185, 110), 'right');
  assert.equal(detectSwipeDirection(100, 100, 105, 190), 'down');
  assert.equal(detectSwipeDirection(100, 100, 115, 110), null);
});

test('DEFAULT_SITE_CONTENT stays within Firestore bounds and contains the 3 NexFlow offers', () => {
  assert.equal(DEFAULT_SITE_CONTENT.site.brandName, 'NexFlow');
  assert.equal(DEFAULT_SITE_CONTENT.services.packages.length, 3);
  assert.equal(DEFAULT_SITE_CONTENT.services.packages[0].name, 'NexFlow Automate');
  assert.equal(DEFAULT_SITE_CONTENT.services.packages[0].price, 'Starting at €199');
  assert.equal(DEFAULT_SITE_CONTENT.services.packages[1].name, 'NexFlow Intelligence');
  assert.equal(DEFAULT_SITE_CONTENT.services.packages[1].price, 'Starting at €399');
  assert.equal(DEFAULT_SITE_CONTENT.services.packages[2].name, 'NexFlow Systems');
  assert.equal(DEFAULT_SITE_CONTENT.services.packages[2].price, 'Starting at €699');

  const serialized = JSON.stringify(DEFAULT_SITE_CONTENT);
  assert.equal(/nexus|nbmp|leadflow|docuflow|flowsync|optimisity/i.test(serialized), false);

  const sanitized = sanitizeSiteContentForFirestore(DEFAULT_SITE_CONTENT);
  assert.deepEqual(sanitized, DEFAULT_SITE_CONTENT);
});

test('SUPPORTED_LANGUAGES provides complete translations and preserves core NexFlow structure', () => {
  assert.deepEqual(
    SUPPORTED_LANGUAGES.map((l) => l.code),
    ['en', 'fr', 'es', 'de'],
  );

  for (const lang of SUPPORTED_LANGUAGES) {
    const content = LOCALIZED_SITE_CONTENT[lang.code];
    const ui = UI_STRINGS[lang.code];
    assert.ok(content, `Missing content for ${lang.code}`);
    assert.ok(ui, `Missing UI strings for ${lang.code}`);
    assert.equal(content.site.brandName, 'NexFlow');
    assert.equal(content.services.packages.length, 3);
    assert.equal(content.services.packages[0].name, 'NexFlow Automate');
    assert.equal(content.services.packages[1].name, 'NexFlow Intelligence');
    assert.equal(content.services.packages[2].name, 'NexFlow Systems');
    assert.equal(content.projects.length, 3);
    assert.equal(ui.sandboxes.assistant.quizzes.length, 2);

    const sanitized = sanitizeSiteContentForFirestore(content);
    assert.deepEqual(sanitized, content);
  }

  const frValidation = validateContactForm(
    { name: '', email: 'bad', subject: '', message: '' },
    UI_STRINGS.fr.contact.validation,
  );
  assert.equal(frValidation.valid, false);
  assert.equal(frValidation.errors.name, UI_STRINGS.fr.contact.validation.name);
  assert.equal(frValidation.errors.email, UI_STRINGS.fr.contact.validation.email);
});
