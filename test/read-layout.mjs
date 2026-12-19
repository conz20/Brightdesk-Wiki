import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);

// Returns a layout or page with its shared parts from docs/_includes in place.
export function readWithIncludes(name) {
  const fill = text => text.replace(/\{% include ([a-z-]+\.html)[^%]*%\}/g, (_, part) =>
    fill(fs.readFileSync(new URL('_includes/' + part, docs), 'utf8')));
  return fill(fs.readFileSync(new URL(name, docs), 'utf8'));
}
