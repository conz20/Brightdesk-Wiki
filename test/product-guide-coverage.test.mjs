import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const productDirectory = path.join(root, 'docs', 'products');
const expected = new Map([
  ['pages.md', 'Brightdesk Pages'],
  ['sheets.md', 'Brightdesk Sheets'],
  ['decks.md', 'Brightdesk Decks'],
  ['notes.md', 'Brightdesk Notes'],
  ['database.md', 'Brightdesk Database'],
  ['forms.md', 'Brightdesk Forms'],
  ['lists.md', 'Brightdesk Lists'],
  ['planner.md', 'Brightdesk Planner'],
  ['to-do.md', 'Brightdesk To Do'],
  ['workspace.md', 'Brightdesk Workspace']
]);

test('customer help contains exactly the ten approved product guides plus separately classified specialist topics', () => {
  const actual = fs.readdirSync(productDirectory).filter(name => name.endsWith('.md')).sort();
  const specialistTopics = ['decks-slide-shows.md'];
  assert.deepEqual(actual, [...expected.keys(), ...specialistTopics].sort());
});

test('specialist Decks slide-show help is not treated as an eleventh customer product', () => {
  const source = fs.readFileSync(path.join(productDirectory, 'decks-slide-shows.md'), 'utf8');
  assert.ok(source.split(/\r?\n/).includes('title: Present a slide show in Brightdesk Decks'));
  assert.ok(source.split(/\r?\n/).includes('permalink: /products/decks-slide-shows.html'));
  assert.ok(source.split(/\r?\n/).includes('status: Needs review'));
  assert.match(source, /Brightdesk Decks/);
});

test('each product guide has the correct title, route and review status', () => {
  for (const [filename, title] of expected) {
    const source = fs.readFileSync(path.join(productDirectory, filename), 'utf8');
    const slug = filename.slice(0, -'.md'.length);
    const lines = source.split(/\r?\n/);
    assert.ok(lines.includes('title: ' + title), filename + ' title must match its approved product');
    assert.ok(lines.includes('permalink: /products/' + slug + '.html'), filename + ' route must match its product');
    assert.ok(lines.includes('status: Needs review'), filename + ' must not claim verification before an end-to-end walkthrough');
    assert.ok(lines.includes('# ' + title), filename + ' heading must match its approved product');
  }
});

test('the Suite getting-started page remains explicitly source-confirmed', () => {
  const source = fs.readFileSync(path.join(root, 'docs', 'customer-start-here.md'), 'utf8');
  assert.ok(source.split(/\r?\n/).includes('status: Source-confirmed'));
});

test('customer guides explain destructive actions and protected minimums', () => {
  const forms = fs.readFileSync(path.join(productDirectory, 'forms.md'), 'utf8');
  const planner = fs.readFileSync(path.join(productDirectory, 'planner.md'), 'utf8');
  const workspace = fs.readFileSync(path.join(productDirectory, 'workspace.md'), 'utf8');
  assert.match(forms, /removes that question's answer from every saved response/i);
  assert.match(planner, /moved to another remaining bucket/i);
  assert.match(planner, /cannot delete its final bucket/i);
  assert.match(workspace, /removes the page and all its content/i);
  assert.match(workspace, /removes that workspace and all its pages/i);
});

test('Pages guide names the supported PDF export control', () => {
  const source = fs.readFileSync(path.join(productDirectory, 'pages.md'), 'utf8');
  assert.ok(source.includes('open **Home** and choose **PDF** in the **Export** group'));
});

test('Sheets guide distinguishes the selected cell reference from its formula input', () => {
  const source = fs.readFileSync(path.join(productDirectory, 'sheets.md'), 'utf8');
  assert.match(source, /selected cell reference.*beside the formula input/i);
});

test('Database and Lists guides warn when a table or list is deleted', () => {
  const database = fs.readFileSync(path.join(productDirectory, 'database.md'), 'utf8');
  const lists = fs.readFileSync(path.join(productDirectory, 'lists.md'), 'utf8');
  assert.match(database, /remove that table and its records/i);
  assert.match(database, /must keep at least one table/i);
  assert.match(lists, /remove the list and all its records/i);
});

test('published product icons remain byte-for-byte copies of the canonical asset library', () => {
  for (const product of expected.keys()) {
    const name = product.replace(/\.md$/, '');
    const sourceIcon = fs.readFileSync(path.join(root, 'assets', 'icons', name + '.svg'), 'utf8');
    const publicIcon = fs.readFileSync(path.join(root, 'docs', 'assets', 'images', 'product-icons', name + '.svg'), 'utf8');
    assert.equal(publicIcon, sourceIcon, name + ' public icon must match the canonical library');
  }
});

test('product pictures match the recorded originals', () => {
  const record = fs.readFileSync(path.join(root, 'docs', 'development', 'guide-evidence-register.md'), 'utf8');
  for (const product of expected.keys()) {
    const name = product.replace(/\.md$/, '');
    for (const mode of ['', '-dark']) {
      const picture = fs.readFileSync(path.join(root, 'docs', 'assets', 'images', 'windows', name + mode + '.png'));
      assert.ok(record.includes(createHash('sha256').update(picture).digest('hex')), name + mode + ' picture must match its evidence record');
    }
  }
});

test('published workflow diagrams match the canonical visual library', () => {
  for (const product of expected.keys()) {
    const name = product.replace(/\.md$/, '');
    const sourceDiagram = fs.readFileSync(path.join(root, 'assets', 'illustrations', 'workflows', 'guide-' + name + '.svg'), 'utf8');
    const publicDiagram = fs.readFileSync(path.join(root, 'docs', 'assets', 'images', 'workflows', 'guide-' + name + '.svg'), 'utf8');
    assert.equal(publicDiagram, sourceDiagram, name + ' public workflow must match the canonical illustration');
  }
});

test('every product guide labels its workflow image as an illustration, not a screenshot', () => {
  for (const product of expected.keys()) {
    const name = product.replace(/\.md$/, '');
    const source = fs.readFileSync(path.join(productDirectory, product), 'utf8');
    assert.ok(source.includes('guide-' + name + '.svg'));
    assert.match(source, /Illustrative workflow, not a screenshot of the Brightdesk interface/i);
  }
});

test('every product workflow diagram is placed in a keyboard-scrollable region', () => {
  for (const product of expected.keys()) {
    const source = fs.readFileSync(path.join(productDirectory, product), 'utf8');
    assert.match(source, /<div class="workflow-diagram-scroll" role="region" tabindex="0" aria-label="Scrollable three-step workflow diagram">/);
    assert.match(source, /class="product-workflow-diagram"/);
  }
});
