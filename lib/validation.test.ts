import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  composeInquiryMessage,
  filterProjectsByCategory,
  isSafeImageUrl,
  sanitizePhoneForTel,
  sanitizePhoneForWhatsApp,
  sortByOrder,
  validateProject,
  validateService,
  validateSiteSettings,
} from './validation';
import { DEFAULT_PROJECTS, DEFAULT_SITE_SETTINGS } from './defaults';

test('phone and WhatsApp URL builders sanitize formatting cleanly', () => {
  assert.equal(sanitizePhoneForTel('+1 (512) 555-0194'), '+15125550194');
  assert.equal(sanitizePhoneForWhatsApp('+1 (512) 555-0194'), '15125550194');
  assert.equal(buildTelUrl('+1 (512) 555-0194'), 'tel:+15125550194');
  assert.equal(
    buildWhatsAppUrl('+1 (512) 555-0194', 'Hello site owner'),
    'https://wa.me/15125550194?text=Hello%20site%20owner'
  );
  assert.equal(buildWhatsAppUrl(''), '#contact');
});

test('isSafeImageUrl allows https and local /images paths while blocking unsafe schemes', () => {
  assert.equal(isSafeImageUrl('/images/hero-construction.jpg'), true);
  assert.equal(isSafeImageUrl('https://example.com/photo.jpg'), true);
  assert.equal(isSafeImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeImageUrl('data:image/svg+xml,<svg/>'), false);
  assert.equal(isSafeImageUrl('http://insecure.example.com/photo.jpg'), false);
  assert.equal(isSafeImageUrl('/images/../etc/passwd'), false);
});

test('validateSiteSettings accepts default settings and rejects empty or unsafe inputs', () => {
  const valid = validateSiteSettings(DEFAULT_SITE_SETTINGS);
  assert.equal(valid.ok, true);
  assert.equal(valid.sanitized?.businessName, DEFAULT_SITE_SETTINGS.businessName);

  const invalid = validateSiteSettings({
    ...DEFAULT_SITE_SETTINGS,
    businessName: '   ',
    heroImageUrl: 'javascript:alert(1)',
    whatsappNumber: '123',
  });
  assert.equal(invalid.ok, false);
  assert.ok(invalid.errors.businessName);
  assert.ok(invalid.errors.heroImageUrl);
  assert.ok(invalid.errors.whatsappNumber);
});

test('validateProject enforces blueprint schema bounds and category enum', () => {
  const ok = validateProject({
    title: 'Bridge Pier Foundation',
    category: 'Structural',
    location: 'Riverfront',
    year: '2026',
    description: 'Deep reinforced concrete foundation works.',
    imageUrl: '/images/project-structural.jpg',
    published: true,
    sortOrder: 3,
  });
  assert.equal(ok.ok, true);
  assert.equal(ok.sanitized?.year, '2026');

  const bad = validateProject({
    title: '',
    category: 'InvalidCategory' as never,
    location: 'Austin',
    year: '26',
    description: 'a'.repeat(601),
    imageUrl: 'javascript:void(0)',
    published: true,
    sortOrder: -1,
  });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.title);
  assert.ok(bad.errors.category);
  assert.ok(bad.errors.year);
  assert.ok(bad.errors.description);
  assert.ok(bad.errors.imageUrl);
  assert.ok(bad.errors.sortOrder);
});

test('validateService enforces required fields and length caps', () => {
  const ok = validateService({
    title: 'Site Excavation',
    description: 'Precision grading and utility trenching.',
    sortOrder: 2,
    active: true,
  });
  assert.equal(ok.ok, true);

  const bad = validateService({
    title: '   ',
    description: 'x'.repeat(401),
    sortOrder: 2000,
    active: true,
  });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.title);
  assert.ok(bad.errors.description);
  assert.ok(bad.errors.sortOrder);
});

test('gallery filtering, sorting, and inquiry composition behave deterministically', () => {
  const residential = filterProjectsByCategory(DEFAULT_PROJECTS, 'Residential');
  assert.equal(residential.length, 2);
  assert.equal(filterProjectsByCategory(DEFAULT_PROJECTS, 'All').length, DEFAULT_PROJECTS.length);

  const sorted = sortByOrder([
    { sortOrder: 5, name: 'B' },
    { sortOrder: 1, name: 'A' },
  ]);
  assert.equal(sorted[0].name, 'A');

  const msg = composeInquiryMessage(
    'Default hello',
    'Alex',
    '+1 512 555 0101',
    'Residential',
    'Need a 2-story home estimate'
  );
  assert.match(msg, /Alex/);
  assert.match(msg, /Residential/);
  assert.match(msg, /2-story home estimate/);
});
