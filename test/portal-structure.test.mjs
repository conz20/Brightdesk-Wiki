import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readWithIncludes } from './read-layout.mjs';
import { currentSection, searchTopics } from '../docs/assets/js/search.js';

const root = new URL('..', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const products = ['pages','sheets','decks','notes','database','forms','lists','planner','to-do','workspace'];

const simplePages = ['index', ...products].map(page => '/simple/' + page + '.html');
const examplePages = ['index', ...products].map(page => '/examples/' + page + '.html');
const technicalPages = ['index', 'system-overview', 'file-formats', 'data-and-privacy', ...products.map(product => 'products/' + product)]
  .map(page => '/technical/' + page + '.html');
const layouts = ['_layouts/default.html', '_layouts/technical.html'];
const block = (text, pattern) => text.match(pattern)?.[1] ?? '';
const routes = text => [...text.matchAll(/'(\/[a-z/-]+\.html)' \| relative_url/g)].map(match => match[1]);

test('the homepage and the list of all guides link to exactly the ten products', () => {
  for (const page of ['docs/index.md', 'docs/everyday/index.md']) {
    const found = [...read(page).matchAll(/href="(?:\.\.\/)?products\/([a-z-]+)\.html"/g)].map(match => match[1]);
    assert.deepEqual([...new Set(found)].filter(slug => slug !== 'decks-slide-shows').sort(), [...products].sort(), page);
  }
});

test('the bar across the top has only search and All documentation, so no menu is repeated', () => {
  for (const name of layouts) {
    const bar = block(readWithIncludes(name), /<header class="site-header">([\s\S]*?)<\/header>/);
    assert.deepEqual([...new Set(routes(bar))], ['/index.html'], name);
    assert.doesNotMatch(bar, /<nav\b/, name);
    const search = bar.indexOf('class="help-search"');
    assert.ok(search > bar.indexOf('class="brand"') && bar.indexOf('class="all-docs"') > search, name);
    assert.match(bar, /<span>All documentation<\/span><\/a>/, name);
  }
});

test('one side list on every page reaches each product, its help pages and every reference', () => {
  const side = read('docs/_includes/side.html');
  const links = routes(side);
  for (const product of products) {
    for (const page of ['/products/', '/simple/', '/examples/', '/technical/products/']) assert.ok(links.includes(page + product + '.html'), page + product);
    assert.ok(side.includes("<details name=\"side-products\"{% if slug == '" + product + "'"), product + ' must open its own section');
  }
  for (const page of ['/simple/index.html', '/customer-start-here.html', '/products/decks-slide-shows.html', ...technicalPages]) assert.ok(links.includes(page), page);
  for (const name of layouts) assert.ok(read('docs/' + name).includes('{% include side.html %}'), name);
});

test('the section links in the side list exist in every product guide', () => {
  for (const product of products) {
    const guide = read('docs/products/' + product + '.md');
    for (const heading of ['Getting started', 'Workflows', 'Troubleshooting and common questions', 'Current feature boundaries']) assert.ok(guide.includes('\n## ' + heading + '\n'), product + ': ' + heading);
  }
});

test('every page ends with links to the help topics and references', () => {
  const footer = routes(read('docs/_includes/footer.html'));
  for (const page of ['/simple/index.html', '/everyday/index.html', '/everyday/troubleshooting.html', '/technical/index.html']) assert.ok(footer.includes(page), page);
  for (const name of layouts) assert.ok(read('docs/' + name).includes('{% include footer.html %}'), name);
});

test('the side list is the only menu, and lists each help topic once', () => {
  const side = read('docs/_includes/side.html');
  assert.ok(!side.includes('search.html') && !side.includes('all-docs'));
  const shared = routes(side.slice(side.indexOf('<h2>For every product</h2>')));
  const listed = shared.filter((page, at) => shared.indexOf(page) === at);
  assert.deepEqual(listed, [
    '/simple/index.html', '/examples/index.html', '/customer-start-here.html', '/everyday/install-update.html',
    '/everyday/languages-and-spelling.html', '/everyday/templates.html', '/everyday/troubleshooting.html', '/technical/index.html',
    '/technical/system-overview.html', '/technical/file-formats.html', '/technical/data-and-privacy.html', '/technical/templates.html'
  ]);
  assert.equal(shared.length, listed.length);
});

test('the homepage gives every product its simple guide, examples, full guide and technical reference', () => {
  const home = read('docs/index.md');
  for (const product of products) {
    for (const page of ['simple/', 'examples/', 'products/', 'technical/products/']) assert.ok(home.includes('<li><a href="' + page + product + '.html">'), page + product);
  }
});

test('the homepage groups the ten products like the side list, with an icon for every product', () => {
  const home = read('docs/index.md');
  const icons = block(home, /<nav class="home-icons" aria-label="Pick a product">([\s\S]*?)<\/nav>/);
  assert.deepEqual([...icons.matchAll(/href="products\/([a-z-]+)\.html"/g)].map(match => match[1]).sort(), [...products].sort());
  const directory = block(home, /<section class="home-directory"[^>]*>([\s\S]*?)<\/section>/);
  const groups = [...directory.matchAll(/<h3>([^<]+)<\/h3>\s*<ul class="shelf shelf-(\d)">([\s\S]*?)\n {2}<\/ul>/g)];
  assert.deepEqual(groups.map(group => group[1]), ['Create and share', 'Work with information', 'Plan and organise']);
  for (const [, title, size, cards] of groups) assert.equal(cards.match(/class="product-card /g).length, Number(size), title);
});

test('every real job on the homepage opens an example that exists', () => {
  const jobs = [...read('docs/index.md').matchAll(/href="examples\/([a-z-]+)\.html#([a-z0-9-]+)"/g)];
  assert.equal(jobs.length, 6);
  for (const [, product, anchor] of jobs) {
    const headings = [...read('docs/examples/' + product + '.md').matchAll(/^## (.+)$/gm)].map(match => match[1].toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-'));
    assert.ok(headings.includes(anchor), product + '#' + anchor);
  }
});

test('the side list groups the ten products by the kind of work they do', () => {
  const side = read('docs/_includes/side.html');
  const titles = [...side.matchAll(/<h2>([^<]+)<\/h2>/g)].map(match => match[1]);
  assert.deepEqual(titles, ['Create and share', 'Work with information', 'Plan and organise', 'For every product', 'Reference']);
  assert.equal(side.match(/class="side-product /g).length, 10);
});

test('guides have an On this page list and previous and next links', () => {
  for (const name of layouts) {
    const layout = read('docs/' + name);
    assert.ok(layout.includes('{% include page-toc.html html=content %}'), name);
    assert.ok(layout.includes('{% include pager.html %}'), name);
  }
  const pager = read('docs/_includes/pager.html');
  for (const product of products) {
    for (const page of ['/simple/', '/examples/', '/products/', '/technical/products/']) assert.ok(pager.includes("{% when '" + page + product + ".html' %}"), page + product);
  }
});

test('the marked section is the last heading that has reached the top of the page', () => {
  const sections = [{ id: 'one', top: -300 }, { id: 'two', top: 80 }, { id: 'three', top: 600 }];
  assert.equal(currentSection(sections, 100), 'two');
  assert.equal(currentSection(sections, 700), 'three');
  assert.equal(currentSection([{ id: 'one', top: 400 }], 100), '');
});

test('a wrong address gets a help page whose links work from any folder', () => {
  const missing = read('docs/404.md');
  assert.match(missing, /^permalink: \/404\.html$/m);
  assert.deepEqual(routes(missing), ['/index.html', '/simple/index.html', '/everyday/index.html']);
  assert.equal(missing.match(/href="/g).length, 3);
});

test('every Help page searches the same approved list of pages in the browser', () => {
  for (const name of layouts) {
    const layout = readWithIncludes(name);
    const allowlist = block(layout, /assign public_help_paths = "([^"]+)"/).split('|');
    assert.deepEqual([...allowlist].sort(), [
      ...simplePages, ...examplePages, ...technicalPages, ...products.map(product => '/products/' + product + '.html'),
      '/everyday/index.html', '/customer-start-here.html', '/everyday/install-update.html',
      '/everyday/languages-and-spelling.html', '/everyday/troubleshooting.html', '/products/decks-slide-shows.html'
    ].sort(), name);
    assert.deepEqual(allowlist.slice(0, 11), simplePages, 'simple guides come first in the results');
    assert.match(layout, /type="module" src="\{\{ '\/assets\/js\/search\.js'/);
    assert.match(layout, /aria-controls="\{\{ field \}\}-results"/);
    assert.match(layout, /aria-live="polite"/);
  }
});

test('shared guide entry points are discoverable', () => {
  const everyday = read('docs/everyday/index.md');
  for (const route of ['install-update.html','languages-and-spelling.html','troubleshooting.html']) assert.ok(everyday.includes(route));
  const suite = read('docs/customer-start-here.md');
  assert.ok(suite.includes('install-update.html')); assert.ok(suite.includes('languages-and-spelling.html'));
  assert.ok(read('docs/products/decks.md').includes('decks-slide-shows.html'));
});

test('each product has one short, numbered simple guide', () => {
  const index = read('docs/simple/index.md');
  assert.deepEqual(fs.readdirSync(new URL('docs/simple/', root)).sort(), ['index.md', ...products.map(product => product + '.md')].sort());
  for (const product of products) {
    const guide = read('docs/simple/' + product + '.md');
    assert.ok(index.includes('href="' + product + '.html"'));
    assert.ok(guide.includes('permalink: /simple/' + product + '.html'));
    assert.ok(guide.includes('product-icons/' + product + '.svg'));
    const steps = guide.match(/^\d+\. /gm) ?? [];
    assert.ok(steps.length >= 3 && steps.length <= 6, product + ' must have three to six steps');
    assert.ok(guide.includes('**What you should see:**'));
    assert.ok(guide.includes('../products/' + product + '.html'));
  }
});

test('every page shows the Brightdesk brand mark', () => {
  const everyday = readWithIncludes(layouts[0]);
  const technical = readWithIncludes(layouts[1]);
  for (const layout of [everyday, technical]) {
    assert.ok(layout.includes('src="{{ \'/favicon.svg\' | relative_url }}"'));
    assert.ok(layout.includes('aria-label="Brightdesk Wiki home"'));
    assert.ok(layout.includes('<span>Brightdesk <span class="brand-light">Wiki</span></span>'));
  }
  const favicon = read('docs/favicon.svg');
  assert.match(favicon, /four-panel Brightdesk symbol/);
  for (const colour of ['#5AD3F0', '#A899FF', '#63A6F7', '#56D0BC', '#16224A']) {
    assert.ok(favicon.includes(colour), 'Brightdesk mark must retain ' + colour);
  }
  assert.doesNotMatch(favicon, /<text/i);
  const social = read('docs/assets/images/brightdesk-help-social.svg');
  assert.ok(social.includes('#16224A'));
  assert.ok(social.includes('brand-s1'));
});

test('all ten guides use the same clear structure and link to their technical reference', () => {
  for (const product of products) {
    const guide = read('docs/products/' + product + '.md');
    const title = product === 'to-do' ? 'To Do' : product[0].toUpperCase() + product.slice(1);
    assert.match(guide, new RegExp('^## Overview$', 'm'));
    assert.match(guide, new RegExp('^## Getting started$', 'm'));
    assert.match(guide, new RegExp('^## Workflows$', 'm'));
    assert.match(guide, new RegExp('^## Troubleshooting and common questions$', 'm'));
    assert.ok(guide.includes('../technical/products/' + product + '.html'));
    assert.ok(guide.includes('Illustrative workflow, not a screenshot of the Brightdesk interface.'));
    assert.ok(guide.includes('../assets/images/workflows/guide-' + product + '.svg'));
    assert.ok(guide.includes('../assets/images/product-icons/' + product + '.svg'));
    assert.match(guide, /Needs review/);
  }
});

test('each technical product reference links back to the matching everyday guide', () => {
  for (const product of products) {
    const reference = read('docs/technical/products/' + product + '.md');
    assert.match(reference, /^layout: technical$/m);
    assert.ok(reference.includes('../../products/' + product + '.html'));
    assert.ok(reference.includes('../../assets/images/product-icons/' + product + '.svg'));
  }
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
  assert.doesNotMatch(script, /\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|localStorage|sessionStorage|document\.cookie)\b/);
});

test('both help areas explain the browser translation privacy boundary', () => {
  for (const path of layouts) {
    const layout = readWithIncludes(path);
    assert.match(layout, /Translation is provided by your browser or its provider, not Brightdesk/);
    assert.match(layout, /that provider may process page text/);
    assert.match(layout, /Check its translation and privacy settings before using the feature/);
    assert.match(layout, /Brightdesk Wiki does not run a separate translation service/);
  }
});

test('the system overview gives minimum and recommended requirements for each system, and what every product uses', () => {
  const page = read('docs/technical/system-overview.md');
  for (const system of ['Windows', 'Mac', 'Linux']) {
    const part = page.slice(page.indexOf('### ' + system + '\n')).split('\n### ')[0];
    assert.ok(part.includes('| Part | Minimum | Recommended |'), system);
    for (const row of ['Processor', 'Memory (RAM)', 'Free space, one product', 'Screen']) assert.ok(part.includes('| ' + row + ' |'), system + ' ' + row);
  }
  const uses = page.slice(page.indexOf('### What each product uses'));
  for (const name of ['Pages', 'Sheets', 'Decks', 'Notes', 'Database', 'Forms', 'Lists', 'Planner', 'To Do', 'Workspace', 'Brightdesk Suite']) assert.match(uses, new RegExp('^\\| ' + name + ' \\| [\\d.]+ GB \\| \\d+ MB \\|$', 'm'), name);
  assert.ok(page.includes('have not been tried on a real Windows computer or Mac'), 'The page must say what has not been tested');
});
