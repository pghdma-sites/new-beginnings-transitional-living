// Sitemap <lastmod> from git: the last commit date of the file behind each URL.
// Never the build time, which changes on every publish, so search engines stop
// trusting it. A URL with no file of its own gets no lastmod rather than a wrong one.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

// In a shallow clone every file looks changed in the latest commit.
let fullHistory = false;
try {
  fullHistory = git('rev-parse', '--is-shallow-repository') === 'false';
} catch {
  // Not a git checkout: leave lastmod out.
}

export function withLastmod(item) {
  if (!fullHistory) return item;
  const path = decodeURI(new URL(item.url).pathname).replace(/\/$/, '');
  const file = [
    `src/pages${path}.astro`,
    `src/pages${path}/index.astro`,
    `src/content${path}.md`,
  ].find((f) => existsSync(f));
  const date = file && git('log', '-1', '--format=%cI', '--', file);
  if (date) item.lastmod = date;
  return item;
}
