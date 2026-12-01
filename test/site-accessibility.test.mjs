import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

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


const layout = fs.readFileSync(new URL('../docs/_layouts/default.html', import.meta.url), 'utf8');

test('help layout exposes navigation, skip link and social metadata', () => {
  assert.match(layout, /<html lang="en-AU">/);
  assert.match(layout, /<a class="skip-link" href="#main">Skip to content<\/a>/);
  assert.match(layout, /<nav class="site-nav" aria-label="Main navigation">/);
  assert.match(layout, /<main id="main" class="main-content/);
  assert.ok(layout.includes("main-content-home"), 'Homepage layout must apply its dedicated width and content styling');
  assert.ok(layout.includes("Brightdesk Help Centre | Brightdesk Suite Guides"), "Homepage browser and social title must describe the Help centre");
  assert.match(layout, /<div class="help-search" role="search" aria-labelledby="help-search-label">/);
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

const technicalLayout = fs.readFileSync(new URL('../docs/_layouts/technical.html', import.meta.url), 'utf8');

test('technical reference layout provides the same keyboard and screen-reader essentials', () => {
  assert.match(technicalLayout, /<html lang="en-AU">/);
  assert.ok(technicalLayout.includes('<a class="skip-link" href="#main">Skip to content</a>'));
  assert.match(technicalLayout, /<nav class="site-nav" aria-label="Main navigation">/);
  assert.match(technicalLayout, /<main id="main" class="technical-layout">/);
  assert.match(technicalLayout, /<aside class="technical-sidebar" aria-label="Technical documentation sections">/);
  assert.match(technicalLayout, /<nav aria-label="Technical reference navigation">/);
  assert.match(technicalLayout, /<div class="help-search" role="search" aria-labelledby="help-search-label">/);
  assert.doesNotMatch(technicalLayout, /<section class="help-search"/);
  assert.match(technicalLayout, /aria-controls="help-search-results"/);
  assert.match(technicalLayout, /role="status" aria-live="polite"/);
  assert.match(technicalLayout, /aria-label="Matching technical references"/);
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


const homepage = fs.readFileSync(new URL('../docs/index.md', import.meta.url), 'utf8');

test('homepage exposes one primary heading and the approved customer-help structure', () => {
  assert.match(homepage, /<header class="home-hero" aria-labelledby="home-title">/);
  assert.equal(homepage.split('<h1').length - 1, 1, 'The homepage must have one primary heading');
  assert.match(homepage, /<div class="home-search" role="search" aria-labelledby="help-search-label">/);
  assert.match(homepage, /<section class="home-suite-start" aria-labelledby="suite-start-title">/);
  assert.match(homepage, /<section class="home-directory" aria-labelledby="directory-title">/);
  assert.match(homepage, /<section class="home-reassurance" aria-labelledby="reassurance-title">/);
  assert.equal((homepage.match(/class="home-product-link"/g) || []).length, 10,
    'The homepage must link to exactly the ten approved customer products');
  assert.ok(homepage.includes('<h2 id="reassurance-title">Clear help. No extra hurdles.</h2>'));
});

test('homepage description is long enough to explain the Help site in search results', () => {
  const line = homepage.split(String.fromCharCode(10)).find(value => value.startsWith('description:'));
  const description = line?.slice('description:'.length).trim();
  assert.ok(description, 'The homepage must declare a search description');
  assert.ok(description.length >= 120 && description.length <= 160,
    'The homepage description should be between 120 and 160 characters');
});


const siteConfig = fs.readFileSync(new URL('../_config.yml', import.meta.url), 'utf8');

test('public output has separate Everyday and Technical page allowlists', () => {
  const publicDefinition = layout.split('assign public_help_paths = "')[1]?.split('"')[0];
  assert.ok(publicDefinition, 'The Everyday Help page allowlist must be explicit');
  assert.deepEqual(publicDefinition.split('|'), [
    '/index.html',
    '/everyday/index.html',
    '/everyday/install-update.html',
    '/everyday/languages-and-spelling.html',
    '/everyday/troubleshooting.html',
    '/customer-start-here.html',
    '/products/pages.html',
    '/products/sheets.html',
    '/products/decks.html',
    '/products/notes.html',
    '/products/database.html',
    '/products/forms.html',
    '/products/lists.html',
    '/products/planner.html',
    '/products/to-do.html',
    '/products/workspace.html'
  ]);
  const technicalDefinition = technicalLayout.split('assign public_technical_paths = "')[1]?.split('"')[0];
  assert.ok(technicalDefinition, 'The Technical Documentation page allowlist must be explicit');
  assert.equal(technicalDefinition.split('|').length, 17);
  assert.ok(layout.includes('assign portal_page_paths = "/index.html|/everyday/index.html" | split: "|"'));
  const exclusions = siteConfig.slice(siteConfig.indexOf('exclude:'));
  for (const folder of ['architecture','development','security','releases']) {
    assert.ok(exclusions.includes('- ' + folder));
  }
  assert.ok(exclusions.includes('- products/decks-slide-shows.md'));
  assert.ok(!exclusions.includes('- everyday') && !exclusions.includes('- technical'));
  assert.ok(layout.includes('Everyday Help') && layout.includes('Technical Documentation'));
});

const everydayPortal = fs.readFileSync(new URL('../docs/everyday/index.md', import.meta.url), 'utf8');

test('Everyday Help landing page provides its own single read-only local search field', () => {
  assert.match(everydayPortal, /<div class="home-search" role="search" aria-labelledby="help-search-label">/);
  assert.match(everydayPortal, /<label id="help-search-label" for="help-search">Search Everyday Help<\/label>/);
  assert.match(everydayPortal, /<input id="help-search" type="search" autocomplete="off"/);
  assert.match(everydayPortal, /aria-controls="help-search-results"/);
  assert.match(everydayPortal, /id="help-search-status" class="search-status" role="status"/);
});

