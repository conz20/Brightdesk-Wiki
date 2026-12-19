function normaliseSearchText(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const SEARCH_STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'can', 'could', 'do', 'does',
  'for', 'from', 'have', 'help', 'how', 'i', 'in', 'is', 'it', 'me', 'my',
  'need', 'of', 'on', 'or', 'please', 'the', 'this', 'to', 'want', 'what',
  'use', 'using', 'when', 'where', 'which', 'who', 'why', 'with', 'would', 'you', 'your'
]);

export function searchTopics(topics, query, limit = 6) {
  const normalisedQuery = normaliseSearchText(query);
  const rawTerms = normalisedQuery.split(/\s+/).filter(Boolean);
  const asksForToDo = /\bto\s+do\b/.test(normalisedQuery);
  const usefulTerms = rawTerms.filter(term =>
    !SEARCH_STOP_WORDS.has(term) || (asksForToDo && (term === 'to' || term === 'do'))
  );
  const terms = usefulTerms.length ? usefulTerms : rawTerms;
  const maximum = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 6;
  if (terms.length === 0 || maximum === 0) return [];
  return topics
    .map((topic, index) => {
      const title = normaliseSearchText(topic.title);
      const searchable = normaliseSearchText([topic.title, topic.searchText].join(' '));
      if (!terms.every(term => searchable.includes(term))) return null;
      const titleScore = terms.reduce((score, term) => score + (title.includes(term) ? 3 : 0), 0);
      return { topic, index, score: titleScore };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, maximum)
    .map(result => result.topic);
}

function initialiseHelpSearch(box) {
  const input = box.querySelector('input');
  const index = document.querySelector('.search-index');
  const results = box.querySelector('.search-results');
  const status = box.querySelector('.search-status');
  if (!input || !index || !results || !status) return;
  const topics = Array.from(index.querySelectorAll('a')).map(link => ({
    title: link.textContent.trim(),
    href: link.getAttribute('href'),
    kind: link.getAttribute('data-kind') || '',
    searchText: link.getAttribute('data-search-text') || ''
  }));
  function updateResults() {
    const query = input.value;
    results.replaceChildren();
    results.hidden = true;
    status.textContent = '';
    if (!normaliseSearchText(query)) return;
    const matches = searchTopics(topics, query);
    if (matches.length === 0) {
      status.textContent = 'Nothing found. Try a product name or a simpler word.';
      return;
    }
    for (const topic of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const kind = document.createElement('small');
      link.href = topic.href;
      link.textContent = topic.title;
      kind.textContent = topic.kind;
      link.append(kind);
      item.append(link);
      results.append(item);
    }
    results.hidden = false;
    status.textContent = matches.length + (matches.length === 1 ? ' page found.' : ' pages found.');
  }
  function moveThroughResults(event) {
    const links = Array.from(results.querySelectorAll('a'));
    const position = links.indexOf(document.activeElement);
    if (event.key === 'Enter' && event.target === input && links.length) {
      event.preventDefault();
      links[0].click();
    } else if (event.key === 'Escape') {
      input.value = '';
      updateResults();
      input.focus();
    } else if (event.key === 'ArrowDown' && links.length) {
      event.preventDefault();
      links[Math.min(position + 1, links.length - 1)].focus();
    } else if (event.key === 'ArrowUp' && position >= 0) {
      event.preventDefault();
      (links[position - 1] || input).focus();
    }
  }
  input.addEventListener('input', updateResults);
  box.addEventListener('keydown', moveThroughResults);
  box.addEventListener('focusout', event => {
    if (!box.contains(event.relatedTarget)) results.hidden = true;
  });
  input.addEventListener('focus', updateResults);
  if (input.value) updateResults();
}

/* Browsers without ::details-content cannot show a closed list, so open it on wide screens. */
function showSideList() {
  const side = document.querySelector('.side');
  if (side && !CSS.supports('selector(::details-content)') && matchMedia('(min-width: 861px)').matches) side.open = true;
}

/* Mark the part of the page being read, in "On this page" and in the side list. */
export function currentSection(sections, line) {
  let current = '';
  for (const section of sections) if (section.top <= line) current = section.id;
  return current;
}

function markCurrentSection() {
  const samePage = link => link.pathname.replace(/\.html$/, '') === location.pathname.replace(/\.html$/, '');
  const groups = ['.page-toc a', '.side-product details[open] a']
    .map(selector => Array.from(document.querySelectorAll(selector)).filter(samePage))
    .map(links => links.map(link => ({ link, id: decodeURIComponent(link.hash.slice(1)).replace(/^main$/, '') })))
    .filter(entries => entries.length > 1);
  if (!groups.length) return;
  let waiting = false;
  function update() {
    waiting = false;
    const line = document.querySelector('.site-header').offsetHeight + 60;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    for (const entries of groups) {
      const sections = entries.filter(entry => entry.id).map(entry => ({ id: entry.id, top: document.getElementById(entry.id)?.getBoundingClientRect().top ?? Infinity }));
      const visible = sections.filter(section => section.top < innerHeight);
      const current = atEnd && scrollY > 0 && visible.length ? visible.at(-1).id : currentSection(sections, line);
      for (const { link, id } of entries) {
        if (id === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }
  function request() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
}

function showCurrentProduct() {
  const side = document.querySelector('.side');
  const current = side?.querySelector('details[open]')?.parentElement;
  if (!current || !matchMedia('(min-width: 861px)').matches) return;
  const box = current.getBoundingClientRect();
  const frame = side.getBoundingClientRect();
  if (box.bottom > frame.bottom) side.scrollTop += Math.min(box.bottom - frame.bottom + 20, box.top - frame.top - 10);
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('.help-search').forEach(initialiseHelpSearch);
  showSideList();
  showCurrentProduct();
  markCurrentSection();
}
