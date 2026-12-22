import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkPublicSite, EXAMPLE_PICTURE_FILES, GUIDE_PICTURE_FILES } from '../scripts/check-public-site.mjs';

const PRODUCTS = ['pages','sheets','decks','notes','database','forms','lists','planner','to-do','workspace'];
const TECHNICAL_PAGES = [
  'technical/index.html','technical/system-overview.html','technical/file-formats.html','technical/data-and-privacy.html',
  'technical/templates.html',
  ...PRODUCTS.map(product => 'technical/products/' + product + '.html')
];
const EXAMPLE_PAGES = ['examples/index.html', ...PRODUCTS.map(product => 'examples/' + product + '.html')];
const SIMPLE_PAGES = ['simple/index.html', ...PRODUCTS.map(product => 'simple/' + product + '.html')];
const PRODUCT_LABELS = {
  pages: 'Pages', sheets: 'Sheets', decks: 'Decks', notes: 'Notes', database: 'Database',
  forms: 'Forms', lists: 'Lists', planner: 'Planner', 'to-do': 'To Do', workspace: 'Workspace'
};
const WORKFLOW_ALT_TEXT = {
  pages: 'Three-step workflow: create a document, write and format it, then save or export.',
  sheets: 'Three-step workflow: enter spreadsheet data, add a formula, then check the result.',
  decks: 'Three-step workflow: add slides, arrange the content, then present your work.',
  notes: 'Three-step workflow: create a note, capture an idea, then keep a copy.',
  database: 'Three-step workflow: create a table, choose fields, then add records.',
  forms: 'Three-step workflow: create a form, add questions, then preview the form.',
  lists: 'Three-step workflow: create a list, add items and columns, then search, filter or sort.',
  planner: 'Three-step workflow: create a plan, add buckets and tasks, then track progress.',
  'to-do': 'Three-step workflow: open My Day, add tasks, then mark finished work complete.',
  workspace: 'Three-step workflow: create a workspace, add pages and blocks, then use a checklist.'
};

function pngOfSize(width, height) {
  const png = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52]).copy(png);
  png.writeUInt32BE(width, 16);
  png.writeUInt32BE(height, 20);
  return png;
}

function siteFixture(t) {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'brightdesk-public-site-'));
  fs.mkdirSync(path.join(rootDir, 'products'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'everyday'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'technical/products'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/css'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/js'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/images/product-icons'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/images/workflows'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/images/windows'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'simple'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'examples'), { recursive: true });
  fs.mkdirSync(path.join(rootDir, 'assets/images/examples'), { recursive: true });
  fs.writeFileSync(path.join(rootDir, 'assets/css/site.css'), 'body { font-family: sans-serif; }\n');
  fs.writeFileSync(path.join(rootDir, 'assets/js/search.js'), 'export function searchTopics() { return []; }\n');
  fs.writeFileSync(path.join(rootDir, '_headers'), "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()\n  Strict-Transport-Security: max-age=31536000\n  Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; upgrade-insecure-requests\n");
  fs.writeFileSync(path.join(rootDir, 'favicon.svg'), "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" role=\"img\" aria-labelledby=\"title desc\"><title id=\"title\">Brightdesk</title><desc id=\"desc\">The original Brightdesk B mark on a blue tile.</desc><rect x=\"2\" y=\"2\" width=\"60\" height=\"60\" rx=\"14\" fill=\"#2457b8\"/><text x=\"32\" y=\"47\" fill=\"#ffffff\" font-family=\"Arial,sans-serif\" font-size=\"46\" font-weight=\"700\" text-anchor=\"middle\">B</text></svg>");
  fs.writeFileSync(path.join(rootDir, 'assets/images/brightdesk-help-social.svg'), "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"630\" viewBox=\"0 0 1200 630\" role=\"img\" aria-labelledby=\"title desc\"><title id=\"title\">Brightdesk Wiki</title><desc id=\"desc\">A Brightdesk Wiki title card introducing Everyday Help and Technical Documentation for the ten Brightdesk products.</desc><rect width=\"1200\" height=\"630\" fill=\"#f4f7fb\"/><rect x=\"64\" y=\"64\" width=\"1072\" height=\"502\" rx=\"32\" fill=\"#ffffff\"/><rect x=\"112\" y=\"116\" width=\"112\" height=\"112\" rx=\"24\" fill=\"#2457b8\"/><text x=\"168\" y=\"198\" fill=\"#ffffff\" font-family=\"Arial,sans-serif\" font-size=\"78\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"112\" y=\"318\" fill=\"#17243a\" font-family=\"Arial,sans-serif\" font-size=\"72\" font-weight=\"700\">Brightdesk Wiki</text><text x=\"114\" y=\"386\" fill=\"#40516a\" font-family=\"Arial,sans-serif\" font-size=\"32\">Clear guidance for your Brightdesk products.</text><rect x=\"112\" y=\"442\" width=\"420\" height=\"64\" rx=\"14\" fill=\"#e8eef9\"/><text x=\"136\" y=\"484\" fill=\"#173f88\" font-family=\"Arial,sans-serif\" font-size=\"24\" font-weight=\"700\">Everyday Help</text><rect x=\"554\" y=\"442\" width=\"520\" height=\"64\" rx=\"14\" fill=\"#edf1f6\"/><text x=\"578\" y=\"484\" fill=\"#26364c\" font-family=\"Arial,sans-serif\" font-size=\"24\" font-weight=\"700\">Technical Documentation</text></svg>");
  const html = "<!doctype html><html lang=\"en-AU\"><head><meta charset=\"utf-8\"><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Brightdesk Wiki\",\"url\":\"https://brightdesk-wiki.pages.dev/\",\"description\":\"Public, read-only customer help for Brightdesk desktop products.\",\"inLanguage\":\"en-AU\"}</script><script type=\"module\" src=\"/assets/js/search.js\"></script></head><body><input id=\"help-search\" type=\"search\"></body></html>\n";
  const icon = '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128" role="img" aria-labelledby="title desc"><title id="title">Test product icon</title><desc id="desc">A sample product icon.</desc><rect width="128" height="128" rx="12" fill="#ffffff"/></svg>';
  const workflow = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" role="img" aria-labelledby="title desc"><title id="title">Test product workflow</title><desc id="desc">A simple three-step product workflow.</desc><rect x="0" y="0" width="1200" height="360" fill="#ffffff"/><text x="20" y="40" font-family="Arial,sans-serif" font-size="20" font-weight="700" text-anchor="start" fill="#111111">Step one</text></svg>';
  fs.writeFileSync(path.join(rootDir, 'index.html'), html);
  fs.writeFileSync(path.join(rootDir, 'everyday/index.html'), html);
  fs.writeFileSync(path.join(rootDir, 'customer-start-here.html'), html);
  fs.writeFileSync(path.join(rootDir, '404.html'), html);
  for (const page of ['everyday/install-update.html','everyday/languages-and-spelling.html','everyday/templates.html','everyday/troubleshooting.html','products/decks-slide-shows.html']) fs.writeFileSync(path.join(rootDir, page), html);
  for (const page of [...SIMPLE_PAGES, ...EXAMPLE_PAGES]) fs.writeFileSync(path.join(rootDir, page), html);
  fs.mkdirSync(path.join(rootDir, 'assets/images/guides'), { recursive: true });
  for (const picture of [...EXAMPLE_PICTURE_FILES, ...GUIDE_PICTURE_FILES]) fs.writeFileSync(path.join(rootDir, picture), pngOfSize(1200, 780));
  for (const page of TECHNICAL_PAGES) fs.writeFileSync(path.join(rootDir, page), html);
  for (const product of PRODUCTS) {
    const label = PRODUCT_LABELS[product];
    const productHtml = html.replace(
      '</body>',
      '<img src="../assets/images/product-icons/' + product + '.svg" alt="Brightdesk ' + label + ' product icon" class="product-guide-icon">' +
      '<img class="window-picture" src="../assets/images/windows/' + product + '.png" alt="Brightdesk ' + label + ' with sample content">' +
      '<img src="../assets/images/workflows/guide-' + product + '.svg" alt="' + WORKFLOW_ALT_TEXT[product] + '" class="product-workflow-diagram"></body>'
    );
    fs.writeFileSync(path.join(rootDir, 'products', product + '.html'), productHtml);
    fs.writeFileSync(path.join(rootDir, 'assets/images/product-icons', product + '.svg'), icon);
    for (const mode of ['', '-dark']) fs.writeFileSync(path.join(rootDir, 'assets/images/windows', product + mode + '.png'), pngOfSize(1440, 920));
    fs.writeFileSync(path.join(rootDir, 'assets/images/workflows/guide-' + product + '.svg'), workflow);
  }
  t.after(() => fs.rmSync(rootDir, { recursive: true, force: true }));
  return rootDir;
}

test('approved first-party canonical and social metadata URLs are allowed', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'index.html');
  const html = fs.readFileSync(file, 'utf8').replace('</head>',
    '<link rel="canonical" href="https://brightdesk-wiki.pages.dev/"><meta property="og:url" content="https://brightdesk-wiki.pages.dev/"><meta property="og:image" content="https://brightdesk-wiki.pages.dev/assets/images/brightdesk-help-social.svg"><meta name="twitter:image" content="https://brightdesk-wiki.pages.dev/assets/images/brightdesk-help-social.svg"></head>');
  fs.writeFileSync(file, html);
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});


test('structured data is restricted to the approved first-party Brightdesk Wiki website identity', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'index.html');
  const html = fs.readFileSync(file, 'utf8').replace('"name":"Brightdesk Wiki"', '"name":"Not Brightdesk"');
  fs.writeFileSync(file, html);
  assert.throws(() => checkPublicSite({ siteRoot }), /unapproved or non-first-party structured data/i);
});

test('an example page can only show its own recorded pictures', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'examples/pages.html');
  const html = fs.readFileSync(file, 'utf8');
  const show = picture => fs.writeFileSync(file, html.replace('</body>', '<img src="../assets/images/examples/' + picture + '.png" alt="A step in Pages"></body>'));
  show('pages-1-1');
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
  for (const picture of ['sheets-1-1', 'pages-9-9']) {
    show(picture);
    assert.throws(() => checkPublicSite({ siteRoot }), /outside the approved local Brightdesk/i, picture);
  }
});

test('the template page can only show the four Pages template pictures', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'everyday/templates.html');
  const html = fs.readFileSync(file, 'utf8');
  const show = picture => fs.writeFileSync(file, html.replace('</body>', '<img src="../assets/images/examples/' + picture + '.png" alt="A step in Pages"></body>'));
  for (const picture of ['pages-templates-1', 'pages-templates-4']) {
    show(picture);
    assert.doesNotThrow(() => checkPublicSite({ siteRoot }), picture);
  }
  for (const picture of ['pages-1-1', 'sheets-templates-1', 'pages-templates-5']) {
    show(picture);
    assert.throws(() => checkPublicSite({ siteRoot }), /outside the approved local Brightdesk/i, picture);
  }
});

test('a complete static customer site passes the public-output gate', t => {
  const siteRoot = siteFixture(t);
  const result = checkPublicSite({ siteRoot });
  assert.equal(result.files, 426);
  assert.equal(result.htmlPages, 56);
});

test('all ten product guides use their matching local icon and workflow diagram with descriptive alternative text', t => {
  const siteRoot = siteFixture(t);
  for (const product of PRODUCTS) {
    const html = fs.readFileSync(path.join(siteRoot, 'products', product + '.html'), 'utf8');
    assert.ok(html.includes('src="../assets/images/product-icons/' + product + '.svg" alt="Brightdesk ' + PRODUCT_LABELS[product] + ' product icon" class="product-guide-icon"'));
    assert.ok(html.includes('src="../assets/images/workflows/guide-' + product + '.svg" alt="' + WORKFLOW_ALT_TEXT[product] + '" class="product-workflow-diagram"'));
  }

  // Validate the actual public boundary instead of rejecting approved first-party
  // canonical and JSON-LD metadata URLs as if they were external page resources.
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});

test('product icon SVGs must contain only the approved static vector elements', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'assets/images/product-icons/pages.svg'),
    '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc"><title id="title">Pages</title><desc id="desc">A document icon.</desc><script>alert(1)</script></svg>'
  );
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /disallowed SVG element: script/i
  );
});

test('product icon SVGs require accessible title and description elements', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'assets/images/product-icons/pages.svg'),
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128" role="img" aria-labelledby="title desc"><title id="title">Pages</title><rect width="128" height="128" fill="#fff"/></svg>'
  );
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /accessible title and description/i
  );
});

test('product guide images must use the matching product icon', t => {
  const siteRoot = siteFixture(t);
  const page = path.join(siteRoot, 'products', 'pages.html');
  const html = fs.readFileSync(page, 'utf8').replace(
    'product-icons/pages.svg',
    'product-icons/sheets.svg'
  );
  fs.writeFileSync(page, html);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /must use its approved local image/i
  );
});

test('product guide workflow diagrams must match the product being documented', t => {
  const siteRoot = siteFixture(t);
  const page = path.join(siteRoot, 'products', 'pages.html');
  const html = fs.readFileSync(page, 'utf8').replace(
    'workflows/guide-pages.svg',
    'workflows/guide-sheets.svg'
  );
  fs.writeFileSync(page, html);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /must use its approved local image/i
  );
});

test('product guide workflow diagrams require meaningful alternative text', t => {
  const siteRoot = siteFixture(t);
  const page = path.join(siteRoot, 'products', 'pages.html');
  const html = fs.readFileSync(page, 'utf8').replace(
    'alt="' + WORKFLOW_ALT_TEXT.pages + '"',
    'alt=""'
  );
  fs.writeFileSync(page, html);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /required meaningful alternative text/i
  );
});

test('workflow SVG text uses only the approved local font family', t => {
  const siteRoot = siteFixture(t);
  const workflowPath = path.join(siteRoot, 'assets/images/workflows/guide-pages.svg');
  const svg = fs.readFileSync(workflowPath, 'utf8').replace(
    'Arial,sans-serif',
    'RemoteWebFont'
  );
  fs.writeFileSync(workflowPath, svg);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /unapproved font family/i
  );
});

test('product guide images require meaningful alternative text', t => {
  const siteRoot = siteFixture(t);
  const page = path.join(siteRoot, 'products', 'pages.html');
  const html = fs.readFileSync(page, 'utf8').replace(
    'alt="Brightdesk Pages product icon"',
    'alt=""'
  );
  fs.writeFileSync(page, html);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /meaningful alternative text/i
  );
});

test('SVG files outside the approved product image paths are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'assets/images/product-icons/extra.svg'),
    '<svg xmlns="http://www.w3.org/2000/svg"></svg>'
  );
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /outside the approved customer-help allowlist/i
  );
});


test('internal maintainer documentation must never enter the public output', t => {
  const siteRoot = siteFixture(t);
  fs.mkdirSync(path.join(siteRoot, 'security'), { recursive: true });
  fs.writeFileSync(path.join(siteRoot, 'security/boundaries.html'), '<!doctype html>private');
  assert.throws(() => checkPublicSite({ siteRoot }), /internal or repository-only content/i);
});

test('private Brightdesk repository links must never be published', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'index.html'), '<!doctype html><a href="https://github.com/conz20/Brightdesk-AI">private</a>');
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL|private Brightdesk GitHub account/i);
});

test('JavaScript and external assets are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'index.html'), '<!doctype html><script src="https://example.com/tracker.js"></script>');
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL|contains JavaScript/i);
});

test('unlisted output file types are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'secret.json'), '{"private":true}');
  assert.throws(() => checkPublicSite({ siteRoot }), /unexpected public output file type/i);
});

test('only the approved customer pages, local CSS and ten product icons are allowed', t => {
  const siteRoot = siteFixture(t);
  fs.mkdirSync(path.join(siteRoot, 'owner-only'), { recursive: true });
  fs.writeFileSync(path.join(siteRoot, 'owner-only/admin.html'), '<!doctype html>owner only');
  assert.throws(() => checkPublicSite({ siteRoot }), /outside the approved customer-help allowlist/i);
});

test('unlisted customer help pages are rejected until explicitly approved', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'extra-guide.html'), '<!doctype html>extra');
  assert.throws(() => checkPublicSite({ siteRoot }), /outside the approved customer-help allowlist/i);
});

test('symbolic-link files are rejected instead of being followed into generated output', {
  skip: process.platform === 'win32'
}, t => {
  const siteRoot = siteFixture(t);
  fs.symlinkSync(path.join(siteRoot, 'index.html'), path.join(siteRoot, 'linked-index.html'), 'file');
  assert.throws(() => checkPublicSite({ siteRoot }), /symbolic link is not allowed in generated output/i);
});

test('symbolic-link directories are rejected instead of being walked into generated output', {
  skip: process.platform === 'win32'
}, t => {
  const siteRoot = siteFixture(t);
  fs.symlinkSync(path.join(siteRoot, 'products'), path.join(siteRoot, 'linked-products'), 'dir');
  assert.throws(() => checkPublicSite({ siteRoot }), /symbolic link is not allowed in generated output/i);
});


test('interactive and editable controls are rejected from the customer help site', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><form><label>Comment <input name="comment"></label><button>Submit</button></form>'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /interactive or editable controls/i);
});

test('inline event handlers and executable URLs are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><a href="javascript:alert(1)" onclick="alert(1)">Open</a>'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /active HTML event handler or executable URL/i);
});

test('embedded frames and plugin content are rejected from customer pages', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><iframe src="/external"></iframe>'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /interactive or editable controls/i);
});

test('protocol-relative external links are rejected from customer pages', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'index.html'), '<!doctype html><a href="//example.com/help">External help</a>');
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL/i);
});

test('protocol-relative stylesheet imports are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'assets/css/site.css'), '@import "//example.com/site.css";\n');
  assert.throws(() => checkPublicSite({ siteRoot }), /external resources/i);
});


test('HTML entity-encoded protocol-relative links are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'index.html'), '<!doctype html><a href="&#x2f;&#x2f;example.com/help">External help</a>');
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL/i);
});

test('named HTML slash references cannot hide external links', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'index.html'), '<!doctype html><a href="&sol;&sol;example.com/help">External help</a>');
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL/i);
});

test('HTML character references cannot hide executable URL schemes', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'index.html'), '<!doctype html><a href="java&#x73;cript:alert(1)">Open</a>');
  assert.throws(() => checkPublicSite({ siteRoot }), /active HTML event handler or executable URL/i);
});

test('a symbolic-link site output root is rejected rather than followed', {
  skip: process.platform === 'win32'
}, t => {
  const realSiteRoot = siteFixture(t);
  const linkedSiteRoot = path.join(
    path.dirname(realSiteRoot),
    path.basename(realSiteRoot) + '-root-link'
  );
  fs.symlinkSync(realSiteRoot, linkedSiteRoot, 'dir');
  t.after(() => fs.rmSync(linkedSiteRoot, { force: true }));

  assert.throws(
    () => checkPublicSite({ siteRoot: linkedSiteRoot }),
    /site output root must not be a symbolic link/i
  );
});


test('external image candidates in srcset are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><img srcset="/local-small.png 1x, //images.example.com/large.png 2x">'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL/i);
});

test('external video poster resources are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><video poster="https://media.example.com/preview.jpg"></video>'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL/i);
});

test('inline styles and style elements are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><p style="background-image:url(//example.com/image.png)">Help</p>'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /inline CSS/i);
});

test('meta refresh navigation is rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><meta http-equiv="refresh" content="0;url=//example.com">'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /automatic navigation/i);
});

test('CSS escapes are rejected because the site needs no escaped CSS values', t => {
  const siteRoot = siteFixture(t);
  const escapedImport = '@' + String.fromCharCode(92) + '69mport "//example.com/site.css";';
  fs.writeFileSync(path.join(siteRoot, 'assets/css/site.css'), escapedImport);
  assert.throws(() => checkPublicSite({ siteRoot }), /CSS escape/i);
});


test('style elements cannot add inline styles or external imports', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><style>@import \"//example.com/site.css\";</style>'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /inline CSS/i);
});

test('non-web URL schemes are rejected in resource attributes', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><img src=\"ftp://images.example.com/photo.png\" alt=\"Example\">'
  );
  assert.throws(() => checkPublicSite({ siteRoot }), /external URL/i);
});


test('decorative Brightdesk site mark may have empty alt only inside a labelled home link', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'customer-start-here.html');
  const html = fs.readFileSync(file, 'utf8').replace(
    '<body><input id="help-search" type="search"></body>',
    '<body><a class="brand" href="/" aria-label="Brightdesk Wiki home"><img class="brand-mark" src="/favicon.svg" alt=""></a><input id="help-search" type="search"></body>'
  );
  fs.writeFileSync(file, html);
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});

test('decorative product directory icons may have empty alt only when their link has visible product text', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'index.html');
  const html = fs.readFileSync(file, 'utf8').replace(
    '<body><input id="help-search" type="search"></body>',
    '<body><a class="home-product-link" href="/products/pages.html"><img class="home-product-icon" src="assets/images/product-icons/pages.svg" alt=""><span>Pages</span></a><input id="help-search" type="search"></body>'
  );
  fs.writeFileSync(file, html);
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});

test('empty alt is rejected for a meaningful image that has no accessible link label', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><img src="assets/images/product-icons/pages.svg" alt=""><input id="help-search" type="search">'
  );
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /meaningful alternative text|justified decorative-image alternative/i
  );
});

test('brand mark is not accepted as decorative outside the labelled Brightdesk home link', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(
    path.join(siteRoot, 'index.html'),
    '<!doctype html><img class="brand-mark" src="/favicon.svg" alt=""><input id="help-search" type="search">'
  );
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /meaningful alternative text|justified decorative-image alternative/i
  );
});


test('the shared Brightdesk site logo is separate from the three required product guide images', t => {
  const siteRoot = siteFixture(t);
  const page = path.join(siteRoot, 'products', 'pages.html');
  const html = fs.readFileSync(page, 'utf8').replace(
    '<body><input id="help-search" type="search">',
    '<body><a class="brand" href="/" aria-label="Brightdesk Wiki home"><img class="brand-mark" src="/favicon.svg" alt=""></a><input id="help-search" type="search">'
  );
  fs.writeFileSync(page, html);
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});


test('technical product references may use their approved local product icon two folders above', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'technical/products/database.html');
  const html = fs.readFileSync(file, 'utf8').replace(
    '<body><input id="help-search" type="search"></body>',
    '<body><input id="help-search" type="search"><img class="technical-product-icon" src="../../assets/images/product-icons/database.svg" alt="Brightdesk Database application icon"></body>'
  );
  fs.writeFileSync(file, html);
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});

test('product icons cannot escape the generated site through a third parent directory', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'technical/products/database.html');
  fs.writeFileSync(
    file,
    '<!doctype html><img src="../../../assets/images/product-icons/database.svg" alt="Brightdesk Database application icon"><input id="help-search" type="search">'
  );
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /outside the approved local Brightdesk brand and product-icon library/i
  );
});


test('approved first-party social SVGs may use a gradient defined inside the same file', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'assets/images/brightdesk-help-social.svg');
  const svg = fs.readFileSync(file, 'utf8').replace(
    '</svg>',
    '<defs><linearGradient id="local-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000000"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs><rect x="0" y="0" width="4" height="4" fill="url(#local-gradient)"/></svg>'
  );
  fs.writeFileSync(file, svg);
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});

test('approved social SVGs reject external gradient or paint URLs', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'assets/images/brightdesk-help-social.svg');
  const svg = fs.readFileSync(file, 'utf8').replace(
    'fill="#f4f7fb"',
    'fill="url(https://example.com/external.svg#paint)"'
  );
  fs.writeFileSync(file, svg);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /active feature or external SVG reference/i
  );
});

test('approved social SVG gradients must resolve to an ID inside the same file', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'assets/images/brightdesk-help-social.svg');
  const svg = fs.readFileSync(file, 'utf8').replace(
    'fill="#f4f7fb"',
    'fill="url(#missing-gradient)"'
  );
  fs.writeFileSync(file, svg);
  assert.throws(
    () => checkPublicSite({ siteRoot }),
    /unresolved local SVG paint reference/i
  );
});

test('the approved icon library files pass exactly as supplied', t => {
  const siteRoot = siteFixture(t);
  for (const product of PRODUCTS) {
    fs.copyFileSync(
      new URL('../docs/assets/images/product-icons/' + product + '.svg', import.meta.url),
      path.join(siteRoot, 'assets/images/product-icons', product + '.svg')
    );
  }
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
});

test('icon filters cannot load an outside image', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'assets/images/product-icons/pages.svg');
  const svg = fs.readFileSync(file, 'utf8').replace('<rect', '<filter id="f"><feImage/></filter><rect');
  fs.writeFileSync(file, svg);
  assert.throws(() => checkPublicSite({ siteRoot }), /disallowed SVG element: feImage/);
});

test('only an XML declaration may come before an icon', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'assets/images/product-icons/pages.svg');
  fs.writeFileSync(file, '<?xml-stylesheet href="a.css"?>' + fs.readFileSync(file, 'utf8'));
  assert.throws(() => checkPublicSite({ siteRoot }), /not a complete SVG document/);
});

test('product pictures must be real PNG files of the recorded size', t => {
  const siteRoot = siteFixture(t);
  const file = path.join(siteRoot, 'assets/images/windows/pages.png');
  fs.writeFileSync(file, '<script>alert(1)</script>');
  assert.throws(() => checkPublicSite({ siteRoot }), /1440 by 920 PNG product picture/);
  fs.writeFileSync(file, pngOfSize(800, 600));
  assert.throws(() => checkPublicSite({ siteRoot }), /1440 by 920 PNG product picture/);
});

test('unlisted PNG files are rejected', t => {
  const siteRoot = siteFixture(t);
  fs.writeFileSync(path.join(siteRoot, 'assets/images/windows/extra.png'), pngOfSize(1440, 920));
  assert.throws(() => checkPublicSite({ siteRoot }), /outside the approved customer-help allowlist/);
});

test('side-list icons may be decorative only inside a link that names the product', t => {
  const siteRoot = siteFixture(t);
  const page = path.join(siteRoot, 'products/pages.html');
  const html = fs.readFileSync(page, 'utf8');
  const icon = '<img class="side-icon" src="/assets/images/product-icons/pages.svg" alt="">';
  fs.writeFileSync(page, html.replace('<body>', '<body><a class="side-link c-pages" href="/products/pages.html">' + icon + 'Pages</a>'));
  assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
  fs.writeFileSync(page, html.replace('<body>', '<body>' + icon));
  assert.throws(() => checkPublicSite({ siteRoot }), /meaningful alternative text/);
});

test('no page may have a second search field', t => {
  for (const name of ['index.html', 'products/pages.html']) {
    const siteRoot = siteFixture(t);
    assert.doesNotThrow(() => checkPublicSite({ siteRoot }));
    const file = path.join(siteRoot, name);
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('</body>', '<input id="home-search" type="search"></body>'));
    assert.throws(() => checkPublicSite({ siteRoot }), /approved read-only Help search field/, name);
  }
});

test('a page that shows a guide picture of another product is rejected', t => {
  for (const [page, picture] of [['products/forms.html', 'lists-1'], ['simple/forms.html', 'simple-lists'], ['everyday/install-update.html', 'forms-1']]) {
    const siteRoot = siteFixture(t);
    const file = path.join(siteRoot, page);
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('</body>', '<img src="../assets/images/guides/' + picture + '.png" alt="A picture from another page"></body>'));
    assert.throws(() => checkPublicSite({ siteRoot }), /Public Wiki check/, page);
  }
});
