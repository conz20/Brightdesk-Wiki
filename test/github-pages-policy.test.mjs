import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const readme = read('../README.md');
const policy = read('../docs/development/github-pages.md');
const config = read('../_config.yml');
const workflow = read('../.github/workflows/quality.yml');
const packageJson = JSON.parse(read('../package.json'));
const layout = read('../docs/_layouts/default.html');
const publicCheck = read('../scripts/check-public-site.mjs');

test('no external hosting integration is configured for the Wiki', () => {
  assert.equal(fs.existsSync(new URL('../.github/mcp.json', import.meta.url)), false);
  assert.equal(fs.existsSync(new URL('../.github/skills/brightdesk-cloudflare-pages/SKILL.md', import.meta.url)), false);
  assert.doesNotMatch(config, /pages\.dev|cloudflare|wrangler/i);
  assert.doesNotMatch(JSON.stringify(packageJson), /cloudflare|wrangler/i);
  assert.doesNotMatch(layout, /pages\.dev|cloudflare|wrangler/i);
  assert.doesNotMatch(publicCheck, /pages\.dev|cloudflare|wrangler/i);
  assert.doesNotMatch(workflow, /cloudflare|wrangler|pages:\s*write|id-token:\s*write|actions\/deploy-pages|actions\/upload-pages-artifact|actions\/configure-pages|github-pages/i);
  assert.match(readme, /Do not create, connect, configure or use Cloudflare Pages/);
});

test('GitHub Pages remains a gated future target, not a configured deployment', () => {
  assert.match(readme, /GitHub is the only approved publishing platform/);
  assert.match(readme, /No public customer Help website is currently verified as deployed/);
  assert.match(readme, /this repository is currently public/i);
  assert.match(readme, /GitHub Pages is available for public repositories on GitHub Free/i);
  assert.match(readme, /If the source repository were ever made private, public GitHub Pages would require an eligible GitHub Pro or higher plan/i);
  assert.match(readme, /do not buy, trial or upgrade a plan/i);
  assert.match(policy, /No GitHub Pages configuration, production deployment, deployed commit or public customer URL is verified/);
  assert.match(policy, /explicit authorisation/);
  assert.equal(packageJson.scripts['build:cloudflare'], undefined);
  assert.equal(packageJson.scripts['build:site'], 'bundle exec jekyll build');
  assert.equal(config.match(/^url:\s*""$/m)?.length, 1);
});

test('quality checks remain read-only and the Help site stays separate from customer software', () => {
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.match(workflow, /runs-on:\s*ubuntu-24\.04/);
  assert.match(workflow, /run: npm run check:site/);
  assert.doesNotMatch(workflow, /pages:\s*write|id-token:\s*write|actions\/deploy-pages|actions\/upload-pages-artifact|actions\/configure-pages/);
  assert.match(policy, /limited to 33 HTML pages/);
  assert.match(policy, /four Everyday Help pages/);
  assert.match(policy, /seventeen Technical Documentation pages/);
  assert.match(policy, /GitHub Pages processes visitor IP addresses/);
  assert.match(policy, /never installed, bundled, linked into product UI or required for offline product use/);
});

test('Wiki source documentation records the live 29-repository portfolio accurately', () => {
  assert.match(readme, /29 repositories/);
  assert.match(readme, /13 public and 16 private/);
  assert.match(policy, /29 repositories/);
  assert.match(policy, /13 public and 16 private/);
  assert.match(readme, /exactly ten customer products/);
  assert.match(policy, /exactly ten product guides/);
});
