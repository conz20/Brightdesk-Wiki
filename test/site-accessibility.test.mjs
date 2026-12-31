import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readWithIncludes } from './read-layout.mjs';

const css = fs.readFileSync(new URL('../docs/assets/css/site.css', import.meta.url), 'utf8');

function relativeLuminance(hex) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  assert.ok(match, `Expected a six-digit hex colour, received ${hex}`);
  const channels = match[1].match(/.{2}/g).map(value => parseInt(value, 16) / 255);
  const linear = channels.map(value =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(first, second) {
  const values = [relativeLuminance(first), relativeLuminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('keyboard focus indicator is visible against both page and content surfaces', () => {
  const rule = css.match(/a:focus-visible\s*\{([^}]*)\}/i);
  assert.ok(rule, 'The stylesheet must provide a visible keyboard focus rule for links');
  const outline = rule[1].match(/outline:\s*(\d+)px\s+solid\s+(#[0-9a-f]{6})/i);
  assert.ok(outline, 'The focus rule must use a solid, explicit-colour outline');
  assert.ok(Number(outline[1]) >= 2, 'The focus outline must be at least 2 CSS pixels wide');

  for (const surface of ['#ffffff', '#f4f7fb']) {
    assert.ok(
      contrastRatio(outline[2], surface) >= 3,
      `Focus outline ${outline[2]} must have at least 3:1 contrast against ${surface}`
    );
  }
});


const layout = readWithIncludes('_layouts/default.html');

test('help layout exposes navigation, skip link and social metadata', () => {
  assert.match(layout, /<html lang="en-AU">/);
  assert.match(layout, /<a class="skip-link" href="#main">Skip to content<\/a>/);
  assert.match(layout, /<nav aria-label="Products and topics">/);
  assert.match(layout, /<main id="main" class="main-content/);
  assert.ok(layout.includes("main-content-home"), 'Homepage layout must apply its dedicated width and content styling');
  assert.ok(layout.includes("Brightdesk Wiki | Brightdesk Suite Guides"), "Homepage browser and social title must describe the Help centre");
  assert.match(layout, /<div class="help-search" role="search" aria-labelledby="\{\{ field \}\}-label">/);
  assert.doesNotMatch(layout, /<section class="help-search"/);
  assert.ok(layout.includes('rel="canonical" href="{{ page.url | absolute_url }}"'));
  assert.ok(layout.includes('property="og:title"'));
  assert.ok(layout.includes('property="og:description"'));
  assert.ok(layout.includes('property="og:url"'));
  assert.ok(layout.includes('property="og:image"'));
  assert.ok(layout.includes('name="twitter:card" content="summary_large_image"'));
  assert.ok(layout.includes('type="application/ld+json"'));
  assert.ok(layout.includes('"@context": "https://schema.org"'));
  assert.ok(layout.includes('"@type": "WebSite"'));
  assert.ok(layout.includes('rel="icon" type="image/svg+xml"'));
});

test('help typography keeps comfortable reading size and spacing', () => {
  const body = css.match(/body\s*\{([^}]*)\}/i);
  assert.ok(body, 'The stylesheet must define body typography');
  assert.match(body[1], /font-size:\s*1\.0625rem/i);
  assert.match(body[1], /line-height:\s*1\.7/i);
});

test('reduced-motion and narrow-screen reading layouts remain supported', () => {
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/i);
  assert.match(css, /scroll-behavior:\s*auto/);
  assert.match(css, /@media\s*\(max-width:\s*600px\)/i);
  assert.match(css, /\.content-card\s*\{[^}]*border-radius:/is);
  assert.match(css, /\.content-card table\s*\{[^}]*overflow-x:\s*auto/is);
});

test('workflow diagrams stay readable and keyboard-scrollable on narrow screens', () => {
  const viewportStart = css.indexOf('.workflow-diagram-scroll {');
  const viewportEnd = css.indexOf('}', viewportStart);
  assert.ok(viewportStart >= 0 && viewportEnd > viewportStart, 'Workflow diagrams need a dedicated horizontal scroll region');
  const viewport = css.slice(viewportStart, viewportEnd);
  assert.ok(viewport.includes('max-width: 100%'));
  assert.ok(viewport.includes('overflow-x: auto'));

  const diagramStart = css.indexOf('.product-workflow-diagram {');
  const diagramEnd = css.indexOf('}', diagramStart);
  assert.ok(diagramStart >= 0 && diagramEnd > diagramStart, 'Workflow diagram image styling must be defined');
  const diagram = css.slice(diagramStart, diagramEnd);
  assert.ok(diagram.includes('min-width: 720px'));
  assert.ok(diagram.includes('height: auto'));

  const focusStart = css.indexOf('.workflow-diagram-scroll:focus-visible {');
  const focusEnd = css.indexOf('}', focusStart);
  assert.ok(focusStart >= 0 && focusEnd > focusStart, 'The scrollable diagram must have a visible keyboard focus state');
  assert.ok(css.slice(focusStart, focusEnd).includes('outline: 3px solid'));
});

test('skip link becomes visible when keyboard-focused', () => {
  const rule = css.match(/\.skip-link:focus\s*\{([^}]*)\}/i);
  assert.ok(rule, 'The skip link must have a visible keyboard-focus state');
  assert.match(rule[1], /top:\s*1rem/i);
});

test('body, secondary and link text maintain readable contrast', () => {
  const root = css.match(/:root\s*\{([^}]*)\}/i);
  assert.ok(root, 'The stylesheet must define its colour tokens');
  const token = name => {
    const match = root[1].match(new RegExp('(?:^|\\s)--' + name + ':\\s*(#[0-9a-f]{6})', 'i'));
    assert.ok(match, 'Missing explicit colour token --' + name);
    return match[1];
  };
  const surfaces = [token('surface'), token('page')];
  const textColours = [token('ink'), token('muted'), token('brand-dark')];
  for (const textColour of textColours) {
    for (const surface of surfaces) {
      assert.ok(
        contrastRatio(textColour, surface) >= 4.5,
        'Text colour ' + textColour + ' must meet 4.5:1 contrast against ' + surface
      );
    }
  }
});

const technicalLayout = readWithIncludes('_layouts/technical.html');

test('technical reference layout provides the same keyboard and screen-reader essentials', () => {
  assert.match(technicalLayout, /<html lang="en-AU">/);
  assert.ok(technicalLayout.includes('<a class="skip-link" href="#main">Skip to content</a>'));
  assert.match(technicalLayout, /<nav aria-label="Products and topics">/);
  assert.match(technicalLayout, /<main id="main" class="technical-layout">/);
  assert.match(technicalLayout, /<summary>Products and topics</);
  assert.match(technicalLayout, /<nav aria-label="Products and topics">/);
  assert.match(technicalLayout, /<div class="help-search" role="search" aria-labelledby="\{\{ field \}\}-label">/);
  assert.doesNotMatch(technicalLayout, /<section class="help-search"/);
  assert.match(technicalLayout, /aria-controls="\{\{ field \}\}-results"/);
  assert.match(technicalLayout, /role="status" aria-live="polite"/);
  assert.match(technicalLayout, /aria-label="Matching help pages"/);
  assert.ok(technicalLayout.includes('rel="canonical" href="{{ page.url | absolute_url }}"'));
  assert.ok(technicalLayout.includes('property="og:title"'));
  assert.ok(technicalLayout.includes('property="og:description"'));
  assert.ok(technicalLayout.includes('property="og:url"'));
  assert.ok(technicalLayout.includes('property="og:image"'));
  assert.ok(technicalLayout.includes('name="twitter:card" content="summary_large_image"'));
  assert.ok(technicalLayout.includes('type="application/ld+json"'));
  assert.ok(technicalLayout.includes('"@context": "https://schema.org"'));
  assert.ok(technicalLayout.includes('"@type": "WebSite"'));
});


const homepage = readWithIncludes('index.md');

test('homepage exposes one primary heading and named section landmarks', () => {
  assert.match(homepage, /<header class="home-hero" aria-labelledby="home-title">/);
  assert.equal(homepage.split('<h1').length - 1, 1, 'The homepage must have one primary heading');
  assert.match(homepage, /<section class="home-directory" aria-labelledby="directory-title">/);
  assert.match(homepage, /<section class="home-guides" aria-labelledby="guides-title">/);
  assert.ok(homepage.includes('href="simple/index.html"'), 'The homepage must lead beginners to the simple guides');
  assert.ok(layout.includes('Brightdesk Wiki is free to read, with no account.'));
});

test('homepage description is long enough to explain the Help site in search results', () => {
  const line = homepage.split(String.fromCharCode(10)).find(value => value.startsWith('description:'));
  const description = line?.slice('description:'.length).trim();
  assert.ok(description, 'The homepage must declare a search description');
  assert.ok(description.length >= 120 && description.length <= 160,
    'The homepage description should be between 120 and 160 characters');
});


test('directory landing pages use page headers and non-article wrappers', () => {
  const everydayIndex = fs.readFileSync(new URL('../docs/everyday/index.md', import.meta.url), 'utf8');
  const technicalIndex = fs.readFileSync(new URL('../docs/technical/index.md', import.meta.url), 'utf8');
  assert.match(everydayIndex, /<header class="portal-hero" aria-labelledby="everyday-title">/);
  assert.match(technicalIndex, /<header class="technical-hero" aria-labelledby="technical-title">/);
  assert.ok(layout.includes('portal_page_paths = "/index.html|/everyday/index.html|/simple/index.html|/examples/index.html"'));
  assert.ok(technicalLayout.includes("page.url == '/technical/index.html'"));
});

test('the side panel has a name, the home page has no search bar of its own, and no table column is left unnamed', () => {
  const side = fs.readFileSync(new URL('../docs/_includes/side.html', import.meta.url), 'utf8');
  assert.match(side, /^<aside class="side-column[^>]* aria-label="Find help">/);
  assert.ok(side.trimEnd().endsWith('</aside>'));
  assert.ok(fs.readFileSync(new URL('../docs/_includes/top.html', import.meta.url), 'utf8').includes('{% include search.html %}'));
  assert.ok(!fs.readFileSync(new URL('../docs/index.md', import.meta.url), 'utf8').includes('search.html'));
  const folder = new URL('../docs/technical/products/', import.meta.url);
  for (const file of fs.readdirSync(folder)) assert.doesNotMatch(fs.readFileSync(new URL(file, folder), 'utf8'), /^\|\s*\|[^\n]*\n\|\s*-/m, file + ' has a table column without a name');
});


test('dark-mode body, secondary and link text meet WCAG contrast against both surfaces', () => {
  const dark = css.match(/@media\\s*\\(prefers-color-scheme:\\s*dark\\)\\s*\\{\\s*:root\\s*\\{([^}]*)\\}/i);
  assert.ok(dark, 'The stylesheet must define a dark colour palette');
  const tokens = Object.fromEntries(
    [...dark[1].matchAll(/--([a-z-]+):\\s*(#[0-9a-f]{6})/gi)].map(match => [match[1], match[2]])
  );
  const token = name => {
    assert.ok(tokens[name], 'Missing explicit dark-mode colour token --' + name);
    return tokens[name];
  };
  const surfaces = [token('surface'), token('page')];
  const textColours = [token('ink'), token('muted'), token('brand-dark')];
  for (const textColour of textColours) {
    for (const surface of surfaces) {
      assert.ok(
        contrastRatio(textColour, surface) >= 4.5,
        'Dark-mode text colour ' + textColour + ' must meet 4.5:1 contrast against ' + surface
      );
    }
  }
});

test('dark-mode keyboard focus indicator remains clearly visible', () => {
  const darkFocus = css.match(/@media\\s*\\(prefers-color-scheme:\\s*dark\\)\\s*\\{[\\s\\S]*?a:focus-visible\\s*\\{([^}]*)\\}/i);
  assert.ok(darkFocus, 'Dark mode must define a keyboard focus style');
  const outline = darkFocus[1].match(/outline-color:\\s*(#[0-9a-f]{6})/i);
  assert.ok(outline, 'Dark-mode focus style must use an explicit colour');
  const surfaces = ['#101112', '#1a1b1d'];
  for (const surface of surfaces) {
    assert.ok(
      contrastRatio(outline[1], surface) >= 3,
      'Dark-mode focus colour ' + outline[1] + ' must meet 3:1 contrast against ' + surface
    );
  }
});
