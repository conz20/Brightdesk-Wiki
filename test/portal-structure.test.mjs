import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { searchTopics } from '../docs/assets/js/search.js';

const root = new URL('..', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const products = ['pages','sheets','decks','notes','database','forms','lists','planner','to-do','workspace'];
const productRoutes = products.map(product => '/products/' + product + '.html');
const everydayPages = ['index','install-update','languages-and-spelling','troubleshooting'];
const everydayRoutes = everydayPages.map(page => '/everyday/' + page + '.html');
const technicalPages = [
  'index',
  'system-overview',
  'file-formats',
  'data-and-privacy',
  'guides/install-update',
  'guides/languages-and-spelling',
  'guides/troubleshooting',
  ...products.map(product => 'products/' + product)
];
const technicalRoutes = technicalPages.map(page => '/technical/' + page + '.html');
const customerRoutes = [
  '/index.html',
  ...everydayRoutes,
  '/customer-start-here.html',
  ...productRoutes
];

test('the customer site keeps Everyday Help and Technical Documentation separate', () => {
  const layout = read('docs/_layouts/default.html');
  const technicalLayout = read('docs/_layouts/technical.html');
  const navStart = layout.indexOf('<nav class="site-nav" aria-label="Main navigation">');
  const navEnd = layout.indexOf('</nav>', navStart);
  assert.ok(navStart >= 0 && navEnd > navStart, 'the shared customer layout must expose its main navigation');
  const nav = layout.slice(navStart, navEnd);
  assert.match(nav, /Everyday Help/);
  assert.match(nav, /Technical Documentation/);
  for (const route of ['/everyday/index.html','/technical/index.html',...productRoutes]) {
    assert.ok(layout.includes(route), 'customer navigation must include ' + route);
  }
  assert.match(technicalLayout, /Everyday Help/);
  assert.match(technicalLayout, /Technical Documentation/);
  assert.doesNotMatch(nav, /decks-slide-shows/);
});

test('the Everyday Help search index contains the homepage, Suite, ten product guides and four shared guides only', () => {
  const layout = read('docs/_layouts/default.html');
  const allowlist = layout.match(/assign public_help_paths = "([^"]+)"/);
  assert.ok(allowlist, 'the shared layout must define the Everyday Help search allowlist');
  assert.deepEqual(allowlist[1].split('|'), customerRoutes);
  assert.ok(!allowlist[1].includes('/technical/'));
  assert.ok(!allowlist[1].includes('decks-slide-shows'));
});

test('Technical Documentation has its own exact seventeen-page search index', () => {
  const layout = read('docs/_layouts/technical.html');
  const allowlist = layout.match(/assign public_technical_paths = "([^"]+)"/);
  assert.ok(allowlist, 'the technical layout must define its own search allowlist');
  assert.deepEqual(allowlist[1].split('|'), technicalRoutes);
  assert.doesNotMatch(allowlist[1], /everyday\/|decks-slide-shows/);
});

test('the homepage directs readers to both help areas and exactly ten approved products', () => {
  const home = read('docs/index.md');
  assert.match(home, /Everyday Help/);
  assert.match(home, /Technical Documentation/);
  assert.ok(home.includes('everyday/index.html'));
  assert.ok(home.includes('technical/index.html'));
  assert.match(home, /Start with Brightdesk Suite/);
  assert.ok(home.includes('customer-start-here.html'));
  for (const product of products) assert.ok(home.includes('products/' + product + '.html'));
  assert.doesNotMatch(home, /decks-slide-shows/);
});

test('the Everyday Help homepage links to all ten product guides and its three shared task guides', () => {
  const everyday = read('docs/everyday/index.md');
  for (const product of products) assert.ok(everyday.includes('../products/' + product + '.html'), product);
  for (const page of ['install-update','languages-and-spelling','troubleshooting']) {
    assert.ok(everyday.includes(page + '.html'), page);
  }
  assert.ok(everyday.includes('../technical/index.html'));
  assert.doesNotMatch(everyday, /decks-slide-shows/);
});

test('each product guide remains self-contained and links only to its approved customer pages', () => {
  for (const product of products) {
    const guide = read('docs/products/' + product + '.md');
    assert.match(guide, /^## Overview$/m);
    assert.match(guide, /^## Getting started$/m);
    assert.match(guide, /^## Workflows$/m);
    assert.match(guide, /^## Troubleshooting and common questions$/m);
    assert.doesNotMatch(guide, /technical\/|everyday\/|decks-slide-shows/);
    assert.match(guide, /Needs review/);
  }
});

test('each technical product reference links back to its matching plain-English guide', () => {
  for (const product of products) {
    const reference = read('docs/technical/products/' + product + '.md');
    assert.ok(reference.includes('../../products/' + product + '.html'), product);
  }
});

test('the Suite guide keeps first-use, language and troubleshooting guidance on the page', () => {
  const suite = read('docs/customer-start-here.md');
  assert.match(suite, /Settings/);
  assert.match(suite, /Languages & dictionaries/);
  assert.match(suite, /Troubleshooting and common questions/);
  assert.doesNotMatch(suite, /technical\/|everyday\/|decks-slide-shows/);
});

test('local Help search finds natural-language product tasks without network services', () => {
  const topics = [
    { title: 'Brightdesk Pages', href: '/products/pages.html', searchText: 'Write documents and export a PDF copy.' },
    { title: 'Brightdesk Sheets', href: '/products/sheets.html', searchText: 'Add formulas and calculate totals.' },
    { title: 'Brightdesk To Do', href: '/products/to-do.html', searchText: 'Keep track of personal tasks and reminders.' }
  ];
  assert.deepEqual(searchTopics(topics, 'export PDF').map(topic => topic.title), ['Brightdesk Pages']);
  assert.deepEqual(searchTopics(topics, 'TO DO').map(topic => topic.title), ['Brightdesk To Do']);
  assert.deepEqual(searchTopics(topics, 'calculate totals').map(topic => topic.title), ['Brightdesk Sheets']);
  assert.deepEqual(searchTopics(topics, 'unknown remote service'), []);
  const script = read('docs/assets/js/search.js');
  assert.doesNotMatch(script, /fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|localStorage|sessionStorage|document.cookie/);
});

test('the shared layout explains the browser translation privacy boundary', () => {
  const layout = read('docs/_layouts/default.html');
  assert.match(layout, /Translation is provided by your browser or its provider, not Brightdesk/);
  assert.match(layout, /that provider may process page text/);
  assert.match(layout, /Check its translation and privacy settings before using the feature/);
  assert.match(layout, /Brightdesk Help does not run a separate translation service/);
});

test('Technical Documentation keeps its own navigation and does not mix the local Everyday search index', () => {
  const layout = read('docs/_layouts/technical.html');
  assert.match(layout, /class="technical-sidebar"/);
  assert.match(layout, /Back to Everyday Help/);
  assert.match(layout, /class="technical-nav-icon"/);
  assert.match(layout, /Search technical overview, file and privacy references/);
});
