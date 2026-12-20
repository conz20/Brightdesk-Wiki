import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = name => fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const readme = read('README.md');

test('the README gives the same website address the site is built for', () => {
  const address = read('_config.yml').match(/^url: "([^"]+)"$/m)[1];
  assert.equal(address, 'https://brightdesk-help.pages.dev');
  assert.ok(readme.includes('](' + address + '/)'), 'README must link to ' + address);
});

test('the README status updates itself instead of naming one published version', () => {
  assert.ok(readme.includes('actions/workflows/quality.yml/badge.svg?branch=main'));
  assert.ok(readme.includes('https://github.com/conz20/Brightdesk-Wiki/commits/main/'));
  assert.doesNotMatch(readme, /\*\*Live:\*\*|Reviewed: \w+day|\/commit\/[0-9a-f]{7,}/);
});

test('the README names the ten products that have guides and the pinned tool versions', () => {
  const listed = [...readme.matchAll(/^\d+\. ([A-Z][A-Za-z ]+)$/gm)].map(match => match[1]);
  const guides = fs.readdirSync(new URL('../docs/technical/products/', import.meta.url)).map(name => name.replace('.md', '')).sort();
  assert.deepEqual(listed.map(name => name.toLowerCase().replace(' ', '-')).sort(), guides);
  assert.ok(readme.includes('**' + read('.node-version').trim() + ' LTS**'));
  assert.ok(readme.includes('**' + read('.ruby-version').trim() + ' stable**'));
});

test('the README lists the same shared topics as the side list', () => {
  const side = read('docs/_includes/side.html');
  const shared = side.slice(side.indexOf('<h2>For every product</h2>'));
  const topics = [...shared.matchAll(/>([^<>{}%]+)<\/a>/g)].map(match => match[1].trim());
  assert.equal(topics.length, 10);
  for (const topic of topics) assert.ok(readme.includes('\n- ' + topic + '\n'), 'README must list ' + topic);
});

test('the README does not send people to a test copy once this design is live', () => {
  assert.doesNotMatch(readme, /design-professional-help/);
});
