#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_SITE_ROOT = path.resolve(SCRIPT_DIR, '..', '_site');
const PRODUCTS = ['pages','sheets','decks','notes','database','forms','lists','planner','to-do','workspace'];
const SHARED_HELP_PAGES = [
  'everyday/install-update.html',
  'everyday/languages-and-spelling.html',
  'everyday/templates.html',
  'everyday/troubleshooting.html',
  'products/decks-slide-shows.html'
];
const SIMPLE_PAGES = ['simple/index.html', ...PRODUCTS.map(product => 'simple/' + product + '.html')];
const EXAMPLE_PAGES = ['examples/index.html', ...PRODUCTS.map(product => 'examples/' + product + '.html')];
const TECHNICAL_PAGES = [
  'technical/index.html',
  'technical/system-overview.html',
  'technical/file-formats.html',
  'technical/data-and-privacy.html',
  'technical/templates.html',
  ...PRODUCTS.map(product => 'technical/products/' + product + '.html')
];
const PRODUCT_LABELS = new Map([
  ['pages', 'Pages'], ['sheets', 'Sheets'], ['decks', 'Decks'], ['notes', 'Notes'],
  ['database', 'Database'], ['forms', 'Forms'], ['lists', 'Lists'], ['planner', 'Planner'],
  ['to-do', 'To Do'], ['workspace', 'Workspace']
]);
const PRODUCT_ICON_FILES = PRODUCTS.map(product => 'assets/images/product-icons/' + product + '.svg');
const PRODUCT_WORKFLOW_FILES = PRODUCTS.map(product => 'assets/images/workflows/guide-' + product + '.svg');
const PRODUCT_WINDOW_FILES = PRODUCTS.flatMap(product => ['', '-dark'].map(mode => 'assets/images/windows/' + product + mode + '.png'));
// Pictures of each worked example: example number, then picture number.
const EXAMPLE_PICTURES = {
  'pages': ['1-1', '2-1', '2-2', '3-1', '4-1', '5-1', '5-2', '6-1', '6-2', '7-1', '7-2', '8-1', '9-1', '10-1', '10-2', '11-1', '11-2', '12-1', '12-2', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'decks': ['1-1', '1-2', '2-1', '3-1', '3-2', '4-1', '5-1', '5-2', '6-1', '7-1', '8-1', '8-2', '9-1', '10-1', '10-2', '11-1', '12-1', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'notes': ['1-1', '2-1', '2-2', '3-1', '4-1', '5-1', '6-1', '6-2', '7-1', '8-1', '9-1', '10-1', '10-2', '11-1', '11-2', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'sheets': ['1-1', '2-1', '3-1', '3-2', '4-1', '4-2', '5-1', '6-1', '7-1', '8-1', '9-1', '9-2', '10-1', '11-1', '11-2', '12-1', '13-1', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'database': ['1-1', '2-1', '2-2', '3-1', '4-1', '5-1', '6-1', '7-1', '7-2', '7-3', '8-1', '9-1', '9-2', '10-1', '10-2', '11-1', '11-2', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'forms': ['1-1', '2-1', '2-2', '3-1', '4-1', '5-1', '6-1', '7-1', '8-1', '9-1', '9-2', '10-1', '10-2', '11-1', '11-2', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'lists': ['1-1', '2-1', '2-2', '3-1', '4-1', '5-1', '6-1', '7-1', '8-1', '9-1', '10-1', '10-2', '11-1', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'planner': ['1-1', '2-1', '2-2', '3-1', '4-1', '5-1', '6-1', '7-1', '8-1', '9-1', '10-1', '10-2', '11-1', '12-1', '12-2', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'to-do': ['1-1', '2-1', '3-1', '4-1', '4-2', '5-1', '6-1', '7-1', '8-1', '9-1', '10-1', '10-2', '11-1', '12-1', 'templates-1', 'templates-2', 'templates-3', 'templates-4'],
  'workspace': ['1-1', '1-2', '2-1', '3-1', '4-1', '5-1', '6-1', '7-1', '8-1', '9-1', '10-1', '11-1', 'templates-1', 'templates-2', 'templates-3', 'templates-4']
};
const HOME_EXAMPLES = ['pages-1-1', 'sheets-1-1', 'decks-1-1', 'forms-1-1', 'planner-4-1', 'to-do-1-1'].map(name => 'assets/images/examples/' + name + '.png');
export const EXAMPLE_PICTURE_FILES = Object.entries(EXAMPLE_PICTURES).flatMap(([product, pictures]) => pictures.map(picture => 'assets/images/examples/' + product + '-' + picture + '.png'));
// Pictures of each task in a full guide, the Suite pages and the slide-show page, then one for each simple guide and technical reference.
const GUIDE_PICTURES = { pages: 11, decks: 11, notes: 11, sheets: 10, database: 11, forms: 9, lists: 10, planner: 9, 'to-do': 10, workspace: 10, suite: 8, 'slide-show': 1 };
export const GUIDE_PICTURE_FILES = [
  ...Object.entries(GUIDE_PICTURES).flatMap(([name, count]) => Array.from({ length: count }, (_, index) => name + '-' + (index + 1))),
  ...PRODUCTS.map(product => 'simple-' + product),
  ...PRODUCTS.map(product => 'export-' + product)
].map(name => 'assets/images/guides/' + name + '.png');
const SUITE_PICTURE_PAGES = ['customer-start-here.html', 'everyday/install-update.html', 'everyday/languages-and-spelling.html'];
const BRAND_IMAGE_FILES = ['favicon.svg', 'assets/images/brightdesk-help-social.svg'];
const APPROVED_SVG_FILES = [...PRODUCT_ICON_FILES, ...PRODUCT_WORKFLOW_FILES, ...BRAND_IMAGE_FILES];
const REQUIRED_FILES = ['index.html','404.html','everyday/index.html','customer-start-here.html','assets/css/site.css','assets/js/search.js','_headers', ...BRAND_IMAGE_FILES, ...SHARED_HELP_PAGES]
  .concat(PRODUCTS.map(product => 'products/' + product + '.html'))
  .concat(SIMPLE_PAGES)
  .concat(EXAMPLE_PAGES)
  .concat(TECHNICAL_PAGES)
  .concat(EXAMPLE_PICTURE_FILES)
  .concat(GUIDE_PICTURE_FILES)
  .concat(PRODUCT_WINDOW_FILES)
  .concat(APPROVED_SVG_FILES);
const ALLOWED_FILES = new Set(REQUIRED_FILES);
const SVG_ELEMENTS = new Set(['svg', 'title', 'desc', 'rect', 'path', 'ellipse', 'circle', 'text', 'g', 'defs', 'linearGradient', 'radialGradient', 'stop', 'filter', 'feDropShadow']);
const SVG_ATTRIBUTES = new Set([
  'xmlns', 'width', 'height', 'viewBox', 'role', 'aria-labelledby', 'id',
  'x', 'y', 'rx', 'ry', 'cx', 'cy', 'r', 'd', 'fill', 'stroke',
  'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'text-anchor',
  'font-family', 'font-size', 'font-weight', 'transform',
  'x1', 'y1', 'x2', 'y2', 'offset', 'stop-color', 'stop-opacity', 'stroke-opacity', 'opacity',
  'filter', 'dx', 'dy', 'stdDeviation', 'flood-color', 'flood-opacity'
]);
const WORKFLOW_ALT_TEXT = new Map([
  ['pages', 'Three-step workflow: create a document, write and format it, then save or export.'],
  ['sheets', 'Three-step workflow: enter spreadsheet data, add a formula, then check the result.'],
  ['decks', 'Three-step workflow: add slides, arrange the content, then present your work.'],
  ['notes', 'Three-step workflow: create a note, capture an idea, then keep a copy.'],
  ['database', 'Three-step workflow: create a table, choose fields, then add records.'],
  ['forms', 'Three-step workflow: create a form, add questions, then preview the form.'],
  ['lists', 'Three-step workflow: create a list, add items and columns, then search, filter or sort.'],
  ['planner', 'Three-step workflow: create a plan, add buckets and tasks, then track progress.'],
  ['to-do', 'Three-step workflow: open My Day, add tasks, then mark finished work complete.'],
  ['workspace', 'Three-step workflow: create a workspace, add pages and blocks, then use a checklist.']
]);
const FORBIDDEN_PATHS = [
  /^(architecture|development|security|releases)\//i,
  /(^|\/)README\.html$/i,
  /(^|\/)package(-lock)?\.json$/i,
  /(^|\/)Gemfile(\.lock)?$/i,
  /(^|\/)\.ruby-version$/i,
  /(^|\/)scripts\//i,
  /(^|\/)test\//i
];

function fail(message) {
  throw new Error('Public Wiki check: ' + message);
}

function validateApprovedSvg(file, source) {
  // The asset library's icons start with a plain XML declaration. Nothing else may come before <svg>.
  const svg = source.replace(/^<\?xml version="1\.0" encoding="UTF-8"\?>\s*/, '');
  const relative = file.split(path.sep).join('/');
  if (!APPROVED_SVG_FILES.includes(relative)) {
    fail('SVG is outside the approved image library: ' + relative);
  }
  if (!/^<svg\b[^>]*>/.test(svg) || !/<\/svg>\s*$/.test(svg)) {
    fail(relative + ' is not a complete SVG document');
  }
  if (!/\bxmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg) ||
      !/\brole="img"/.test(svg) || !/\baria-labelledby="title desc"/.test(svg) ||
      !/<title id="title">[\s\S]+?<\/title>/.test(svg) ||
      !/<desc id="desc">[\s\S]+?<\/desc>/.test(svg)) {
    fail(relative + ' must include an SVG namespace, image role, accessible title and description');
  }

  const withoutNamespace = svg.replace('xmlns="http://www.w3.org/2000/svg"', '');
  const localPaintReferences = [...svg.matchAll(/url\(\s*#([A-Za-z_][A-Za-z0-9_.:-]*)\s*\)/g)];
  const withoutLocalPaintReferences = svg.replace(/url\(\s*#[A-Za-z_][A-Za-z0-9_.:-]*\s*\)/g, '');
  if (/(?:https?:)?\/\//i.test(withoutNamespace) ||
      /(?:javascript|data|vbscript):|url\s*\(|\son[a-z][a-z0-9_-]*\s*=|\b(?:href|xlink:href|src)\s*=|<style\b/i.test(withoutLocalPaintReferences)) {
    fail(relative + ' contains an active feature or external SVG reference');
  }
  const elementIds = new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const reference of localPaintReferences) {
    if (!elementIds.has(reference[1])) {
      fail(relative + ' contains an unresolved local SVG paint reference: ' + reference[1]);
    }
  }

  const stack = [];
  let rootSeen = false;
  let rootClosed = false;
  const tags = [...svg.matchAll(/<\/?([a-z][a-z0-9:-]*)\b[^>]*>/gi)];
  if (tags.length === 0) fail(relative + ' contains no SVG elements');
  for (const match of tags) {
    const token = match[0];
    const name = match[1];
    if (!SVG_ELEMENTS.has(name)) fail(relative + ' contains a disallowed SVG element: ' + name);
    const attributeText = token.replace(/^<\/?[a-z][a-z0-9:-]*/i, '').replace(/\/?>$/, '');
    const attributeMatches = [...attributeText.matchAll(/\s+([a-zA-Z_:][a-zA-Z0-9:_.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)];
    const parsedAttributeText = attributeMatches.map(item => item[0]).join('');
    if (parsedAttributeText.trim() !== attributeText.trim()) {
      fail(relative + ' contains malformed or unsupported SVG attributes');
    }
    for (const attribute of attributeMatches) {
      const attributeName = attribute[1];
      const attributeValue = attribute[2] ?? attribute[3] ?? '';
      if (!SVG_ATTRIBUTES.has(attributeName)) {
        fail(relative + ' contains a disallowed SVG attribute: ' + attributeName);
      }
      if (attributeName === 'font-family' && attributeValue !== 'Arial,sans-serif') {
        fail(relative + ' uses an unapproved font family');
      }
    }

    if (token.startsWith('</')) {
      if (rootClosed || stack.pop() !== name) {
        fail(relative + ' contains incorrectly nested SVG elements');
      }
      if (stack.length === 0) {
        if (name !== 'svg') fail(relative + ' has an invalid SVG root');
        rootClosed = true;
      }
    } else {
      if (rootClosed) fail(relative + ' contains elements after its SVG root');
      if (stack.length === 0) {
        if (rootSeen || name !== 'svg') fail(relative + ' must have exactly one SVG root');
        rootSeen = true;
      }
      if (!token.endsWith('/>')) stack.push(name);
    }
  }
  if (stack.length !== 0 || !rootSeen || !rootClosed || tags[0][1] !== 'svg') {
    fail(relative + ' contains unclosed or incorrectly nested SVG elements');
  }
}

function validatePicture(file, png, width, height) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!png.subarray(0, 8).equals(signature) || png.length < 24 ||
      png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
    fail(file + ' must be a ' + width + ' by ' + height + ' PNG product picture');
  }
  if (png.length > 250000) fail(file + ' is too large for a Help page picture');
}

function walkFiles(rootDir, currentDir) {
  const output = [];
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const fullPath = path.join(currentDir, entry.name);
    const relative = path.relative(rootDir, fullPath).split(path.sep).join('/');
    if (entry.isSymbolicLink()) fail('symbolic link is not allowed in generated output: ' + relative);
    if (entry.isDirectory()) output.push(...walkFiles(rootDir, fullPath));
    else if (entry.isFile()) output.push(relative);
    else fail('unsupported generated output entry: ' + relative);
  }
  return output;
}

function decodeHtmlCharacterReferences(value) {
  return value
    .replace(/&#(x[0-9a-f]+|[0-9]+);?/gi, (match, numeric) => {
      const codePoint = numeric[0].toLowerCase() === 'x'
        ? Number.parseInt(numeric.slice(1), 16)
        : Number.parseInt(numeric, 10);
      if (!Number.isInteger(codePoint) || codePoint <= 0 || codePoint > 0x10ffff ||
          (codePoint >= 0xd800 && codePoint <= 0xdfff)) return '\uFFFD';
      return String.fromCodePoint(codePoint);
    })
    .replace(/&colon;?/gi, ':')
    .replace(/&sol;?/gi, '/')
    .replace(/&Tab;/gi, '\t')
    .replace(/&NewLine;/gi, '\n');
}

function stripApprovedMetadataUrls(html) {
  const withoutApprovedStructuredDataUrls = html.replace(
    /<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,
    tag => tag
      .replace(/https:\/\/schema\.org/gi, '')
      .replace(/https:\/\/brightdesk-wiki\.pages\.dev\//gi, '')
  );
  return withoutApprovedStructuredDataUrls.replace(/<(?:link|meta)\b[^>]*>/gi, tag => {
    const canonical = /<link\b/i.test(tag) && /\brel\s*=\s*(["'])canonical\1/i.test(tag);
    const openGraph = /<meta\b/i.test(tag) && /\bproperty\s*=\s*(["'])og:(?:url|image)\1/i.test(tag);
    const twitter = /<meta\b/i.test(tag) && /\bname\s*=\s*(["'])twitter:image\1/i.test(tag);
    if (!canonical && !openGraph && !twitter) return tag;
    return tag.replace(/https:\/\/brightdesk-wiki\.pages\.dev(?=\/)/gi, '');
  });
}

function getNormalizedUrlAttributes(html) {
  const values = [];
  const pattern = /\b(href|src|srcset|poster|data|action|formaction|background|xlink:href)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
  for (const match of html.matchAll(pattern)) {
    values.push({
      name: match[1].toLowerCase(),
      value: match[2] ?? match[3] ?? match[4] ?? ''
    });
  }
  return values;
}

function urlCandidates(attribute) {
  return attribute.name === 'srcset'
    ? attribute.value.split(',').map(candidate => candidate.trim().split(/\s+/, 1)[0] ?? '')
    : [attribute.value];
}

function normalizeUrl(value) {
  return value.replace(/[\u0000-\u0020\u007f]+/g, '').trim();
}

function containsExecutableUrl(attribute) {
  return urlCandidates(attribute).some(candidate =>
    /^(?:javascript|data|vbscript):/i.test(normalizeUrl(candidate))
  );
}

function containsUnsafeUrl(attribute) {
  return urlCandidates(attribute).some(candidate =>
    /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(normalizeUrl(candidate))
  );
}

export function checkPublicSite({ siteRoot = DEFAULT_SITE_ROOT } = {}) {
  const rootDir = path.resolve(siteRoot);
  let rootMetadata;
  try {
    rootMetadata = fs.lstatSync(rootDir);
  } catch {
    fail('site output directory does not exist: ' + rootDir);
  }
  if (rootMetadata.isSymbolicLink()) {
    fail('site output root must not be a symbolic link: ' + rootDir);
  }
  if (!rootMetadata.isDirectory()) {
    fail('site output path must be a real directory: ' + rootDir);
  }
  const files = walkFiles(rootDir, rootDir);
  const fileSet = new Set(files);
  for (const required of REQUIRED_FILES) {
    if (!fileSet.has(required)) fail('required customer page or asset is missing: ' + required);
  }
  for (const file of files) {
    // Give security-specific failures precedence over the general allowlist so
    // tests and CI identify the actual boundary being protected.
    if (FORBIDDEN_PATHS.some(pattern => pattern.test(file))) {
      fail('internal or repository-only content was included: ' + file);
    }
    if (!/\.(html|css|js|svg|png)$/i.test(file) && file !== '_headers') {
      fail('unexpected public output file type: ' + file);
    }
    if (!ALLOWED_FILES.has(file)) {
      fail('file is outside the approved customer-help allowlist: ' + file);
    }
  }

  const htmlFiles = files.filter(file => file.endsWith('.html'));
  for (const file of htmlFiles) {
    const html = decodeHtmlCharacterReferences(fs.readFileSync(path.join(rootDir, file), 'utf8'));
    const safetyHtml = stripApprovedMetadataUrls(html);
    if (!/<!doctype html>/i.test(html)) fail(file + ' is missing an HTML doctype');
    if (/<(?:form|textarea|select|button|iframe|object|embed)\b/i.test(html) || /\bcontenteditable(?:\s|=|>)/i.test(html)) {
      fail(file + ' contains interactive or editable controls; customer help must remain read-only');
    }
    const urlAttributes = getNormalizedUrlAttributes(safetyHtml);
    // JSON-LD is inert page metadata, not a resource request. Its approved
    // schema.org context and first-party site URL are validated below, so omit
    // only that metadata block from the broad external-resource text scan.
    const resourceSafetyHtml = safetyHtml.replace(
      /<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,
      ''
    );
    if (/\son[a-z][a-z0-9_-]*\s*=/i.test(safetyHtml) ||
        urlAttributes.some(containsExecutableUrl)) {
      fail(file + ' contains an active HTML event handler or executable URL');
    }
    if (/<style\b/i.test(html) || /\sstyle\s*=/i.test(html)) {
      fail(file + ' contains inline CSS; customer styling must use the approved local stylesheet');
    }
    if (/<meta\b[^>]*\bhttp-equiv\s*=\s*["']?refresh\b/i.test(html)) {
      fail(file + ' contains automatic navigation through a meta refresh');
    }
    if (/(?:https?:)?\/\//i.test(resourceSafetyHtml) || urlAttributes.some(containsUnsafeUrl)) {
      fail(file + ' contains an external URL; public help pages must not load third-party resources or expose private repositories');
    }
    if (/github\.com\/conz20/i.test(html)) fail(file + ' contains a link to the private Brightdesk GitHub account');

    const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
    const productPageMatch = file.match(/^products\/([a-z-]+)\.html$/);
    const productPage = productPageMatch && PRODUCTS.includes(productPageMatch[1]) ? productPageMatch : null;
    const imageAttribute = (imageTag, name) => {
      const pattern = new RegExp('\\b' + name + '=["\\x27]([^"\\x27]*)["\\x27]', 'i');
      return imageTag.match(pattern)?.[1] ?? null;
    };
    const hasTextBearingAnchor = (imageTag, requiredClass, requiredLabel = null) => {
      for (const match of html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)) {
        const anchor = match[0];
        const openingTag = anchor.match(/^<a\b[^>]*>/i)?.[0] || '';
        const className = openingTag.match(/\bclass=["']([^"']*)["']/i)?.[1] || '';
        const ariaLabel = openingTag.match(/\baria-label=["']([^"']*)["']/i)?.[1] || '';
        if (!anchor.includes(imageTag) || !className.split(/\s+/).includes(requiredClass)) continue;
        const visibleText = anchor.replace(imageTag, '').replace(/<[^>]*>/g, '').replace(/[→←]/g, '').trim();
        if (requiredLabel && ariaLabel !== requiredLabel) continue;
        if (visibleText || ariaLabel) return true;
      }
      return false;
    };
    const isBrandMark = imageTag =>
      imageAttribute(imageTag, 'class') === 'brand-mark' &&
      /^(?:\/)?favicon\.svg$/i.test(imageAttribute(imageTag, 'src') || '') &&
      hasTextBearingAnchor(imageTag, 'brand', 'Brightdesk Wiki home');
    const isDecorativeBrandMark = imageTag =>
      isBrandMark(imageTag) && imageAttribute(imageTag, 'alt') === '';
    const isDecorativeProductIcon = imageTag =>
      imageAttribute(imageTag, 'class') === 'home-product-icon' &&
      /^(?:\.\.\/){0,2}assets\/images\/product-icons\/(?:pages|sheets|decks|notes|database|forms|lists|planner|to-do|workspace)\.svg$/i.test(imageAttribute(imageTag, 'src') || '') &&
      imageAttribute(imageTag, 'alt') === '' &&
      hasTextBearingAnchor(imageTag, 'home-product-link');
    const isSideIcon = imageTag =>
      imageAttribute(imageTag, 'class') === 'side-icon' &&
      /^\/assets\/images\/product-icons\/(?:pages|sheets|decks|notes|database|forms|lists|planner|to-do|workspace)\.svg$/.test(imageAttribute(imageTag, 'src') || '') &&
      imageAttribute(imageTag, 'alt') === '' &&
      hasTextBearingAnchor(imageTag, 'side-link');
    if (imageTags.some(imageTag => {
      const alternative = imageAttribute(imageTag, 'alt');
      return alternative === null || (!alternative.trim() && !isDecorativeBrandMark(imageTag) && !isDecorativeProductIcon(imageTag) && !isSideIcon(imageTag));
    })) {
      fail(file + ' does not provide the required meaningful alternative text or a justified decorative-image alternative for each image');
    }
    // A page may show only its own guide pictures.
    const isGuidePicture = imageTag => {
      const source = (imageAttribute(imageTag, 'src') || '').replace(/^(?:\.\.\/){1,2}/, '');
      if (!GUIDE_PICTURE_FILES.includes(source)) return false;
      const name = source.slice('assets/images/guides/'.length, -'.png'.length);
      if (SUITE_PICTURE_PAGES.includes(file)) return name.startsWith('suite-');
      if (file === 'products/decks-slide-shows.html') return name.startsWith('slide-show-') || name.startsWith('decks-');
      if (file.startsWith('simple/')) return name === 'simple-' + file.slice('simple/'.length, -'.html'.length);
      if (file.startsWith('technical/products/')) return name === 'export-' + file.slice('technical/products/'.length, -'.html'.length);
      return Boolean(productPage) && name.replace(/-\d+$/, '') === productPage[1];
    };
    if (!productPage && imageTags.some(imageTag => {
      const source = imageAttribute(imageTag, 'src') || '';
      const className = imageAttribute(imageTag, 'class') || '';
      const isProductIcon = /^(?:\.\.\/){0,2}assets\/images\/product-icons\/[a-z-]+\.svg$/i.test(source);
      const isApprovedBrandMark = isBrandMark(imageTag);
      const isHomeWindow = file === 'index.html' && className === 'window-picture' &&
        PRODUCTS.some(product => source === 'assets/images/windows/' + product + '.png');
      const isHomeExample = file === 'index.html' && className === 'example-picture' && HOME_EXAMPLES.includes(source);
      const isExamplePicture = /^examples\/[a-z-]+\.html$/.test(file) &&
        source.startsWith('../assets/images/examples/' + file.slice('examples/'.length, -'.html'.length) + '-') &&
        EXAMPLE_PICTURE_FILES.includes(source.slice(3));
      // The shared template page shows the four Pages template pictures, and no others.
      const isTemplatePagePicture = file === 'everyday/templates.html' &&
        /^\.\.\/assets\/images\/examples\/pages-templates-[1-4]\.png$/.test(source);
      return !isProductIcon && !isApprovedBrandMark && !isTemplatePagePicture && !isSideIcon(imageTag) && !isHomeWindow && !isHomeExample && !isExamplePicture && !isGuidePicture(imageTag);
    })) {
      fail(file + ' contains an image outside the approved local Brightdesk brand and product-icon library');
    }

    if (productPage) {
      const product = productPage[1];
      const productImageTags = imageTags.filter(imageTag => !isBrandMark(imageTag) && !isSideIcon(imageTag) && !isGuidePicture(imageTag));
      if (!PRODUCTS.includes(product) || productImageTags.length !== 3) {
        fail(file + ' must contain exactly one product icon, one product picture and one workflow diagram, separate from the shared navigation');
      }

      const expectedImages = [
        {
          source: '../assets/images/product-icons/' + product + '.svg',
          alternative: 'Brightdesk ' + PRODUCT_LABELS.get(product) + ' product icon',
          className: 'product-guide-icon'
        },
        {
          source: '../assets/images/windows/' + product + '.png',
          alternative: 'Brightdesk ' + PRODUCT_LABELS.get(product) + ' with sample content',
          className: 'window-picture'
        },
        {
          source: '../assets/images/workflows/guide-' + product + '.svg',
          alternative: WORKFLOW_ALT_TEXT.get(product),
          className: 'product-workflow-diagram'
        }
      ];

      productImageTags.forEach((imageTag, index) => {
        const expected = expectedImages[index];
        const source = imageTag.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2];
        const alternative = imageTag.match(/\balt\s*=\s*(["'])(.*?)\1/i)?.[2];
        const className = imageTag.match(/\bclass\s*=\s*(["'])(.*?)\1/i)?.[2];
        if (source !== expected.source) {
          fail(file + ' must use its approved local image: ' + expected.source);
        }
        if (alternative !== expected.alternative) {
          fail(file + ' must provide the required meaningful alternative text');
        }
        if (className !== expected.className) {
          fail(file + ' must use the approved image presentation class: ' + expected.className);
        }
      });
    }

    const scriptTags = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(match => match[0]);
    const structuredDataTags = scriptTags.filter(tag => /\btype=["']application\/ld\+json["']/i.test(tag));
    const executableScriptTags = scriptTags.filter(tag => !/\btype=["']application\/ld\+json["']/i.test(tag));
    if (structuredDataTags.length !== 1) {
      fail(file + ' must contain exactly one approved static WebSite structured-data block');
    }
    const structuredDataContent = structuredDataTags[0].replace(/^<script\b[^>]*>/i, '').replace(/<\/script>$/i, '').trim();
    let structuredData;
    try {
      structuredData = JSON.parse(structuredDataContent);
    } catch {
      fail(file + ' contains invalid JSON-LD structured data');
    }
    const expectedStructuredDataKeys = ['@context', '@type', 'name', 'url', 'description', 'inLanguage'].sort();
    if (Object.keys(structuredData).sort().join('|') !== expectedStructuredDataKeys.join('|') ||
        structuredData['@context'] !== 'https://schema.org' ||
        structuredData['@type'] !== 'WebSite' ||
        structuredData.name !== 'Brightdesk Wiki' ||
        structuredData.url !== 'https://brightdesk-wiki.pages.dev/' ||
        structuredData.description !== 'Public, read-only customer help for Brightdesk desktop products.' ||
        structuredData.inLanguage !== 'en-AU') {
      fail(file + ' contains unapproved or non-first-party structured data');
    }
    if (executableScriptTags.length !== 1 ||
        !/^<script\b(?=[^>]*\bsrc=["']\/assets\/js\/search\.js["'])(?=[^>]*\btype=["']module["'])[^>]*>\s*<\/script>$/i.test(executableScriptTags[0]) ||
        /<script\b/i.test(html.replace(structuredDataTags[0], '').replace(executableScriptTags[0] || '', ''))) {
      fail(file + ' contains JavaScript other than the approved local Help search script');
    }
  }

  for (const file of files.filter(item => item.endsWith('.svg'))) {
    validateApprovedSvg(file, fs.readFileSync(path.join(rootDir, file), 'utf8'));
  }

  for (const file of PRODUCT_WINDOW_FILES) {
    validatePicture(file, fs.readFileSync(path.join(rootDir, file)), 1440, 920);
  }
  for (const file of [...EXAMPLE_PICTURE_FILES, ...GUIDE_PICTURE_FILES]) {
    validatePicture(file, fs.readFileSync(path.join(rootDir, file)), 1200, 780);
  }

  const searchScript = fs.readFileSync(path.join(rootDir, 'assets/js/search.js'), 'utf8');
  if (/(?:https?:)?\/\/|\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|localStorage|sessionStorage|eval|importScripts)\b|document\.cookie|new Function|new Worker/i.test(searchScript)) {
    fail('the local Help search script must not use network access, executable code generation or visitor storage');
  }

  const headers = fs.readFileSync(path.join(rootDir, '_headers'), 'utf8');
  const requiredHeaders = [
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy: strict-origin-when-cross-origin',
    'X-Frame-Options: DENY',
    'Permissions-Policy: camera=(), microphone=(), geolocation=()',
    'Strict-Transport-Security: max-age=31536000',
    "Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; upgrade-insecure-requests"
  ];
  if (!headers.startsWith('/*') || !requiredHeaders.every(header => headers.includes(header))) {
    fail('Cloudflare response headers must enforce the approved privacy and browser security policy');
  }

  const css = fs.readFileSync(path.join(rootDir, 'assets/css/site.css'), 'utf8');
  if (/\\/.test(css)) fail('site CSS contains a CSS escape that could hide an external resource');
  if (/@import\b/i.test(css) || /(?:https?:)?\/\//i.test(css) || /url\s*\(/i.test(css)) fail('site CSS loads external resources');
  for (const file of htmlFiles) {
    const html = decodeHtmlCharacterReferences(fs.readFileSync(path.join(rootDir, file), 'utf8'));
    const searchInputs = [...html.matchAll(/<input\b[^>]*>/gi)].map(match => match[0]);
    if (searchInputs.length !== 1 || !/^<input\b(?=[^>]*\bid=["']help-search["'])(?=[^>]*\btype=["']search["'])[^>]*>$/i.test(searchInputs[0])) {
      fail(file + ' must contain only the approved read-only Help search field');
    }
  }

  return { files: files.length, htmlPages: htmlFiles.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const siteRoot = process.argv[2] ? path.resolve(process.argv[2]) : DEFAULT_SITE_ROOT;
    const result = checkPublicSite({ siteRoot });
    console.log('Public Wiki check passed: ' + result.htmlPages + ' simple, example, full and technical help pages and ' + result.files +
      ' static files; no private repository links, internal docs or external resources.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
