/**
 * Runs after `react-router build`. For every pre-rendered page at
 * build/client/<path>/index.html, writes a copy at build/client/<path>.html.
 *
 * Why: Netlify serves <path>/index.html only at "/<path>/", so a request for
 * "/pricing" got a 301 to "/pricing/". The site's canonical tags, sitemap and links
 * all use "/pricing" (no slash), so search engines were pointed at a redirect.
 * With pricing.html present, Netlify answers "/pricing" directly with a 200.
 * The index.html copies stay, so "/pricing/" keeps working too.
 *
 * The HTML references assets by absolute path (/assets/...), so a copy one folder
 * up loads exactly the same files.
 */
import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = 'build/client';

/** Folders under build/client that hold a pre-rendered index.html, excluding the root. */
function pageDirs(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'assets') continue;
    const child = join(dir, entry.name);
    if (existsSync(join(child, 'index.html'))) found.push(child);
    found.push(...pageDirs(child));
  }
  return found;
}

if (!existsSync(join(ROOT, 'index.html'))) {
  console.error(`[flat-html] ${ROOT}/index.html not found: run react-router build first.`);
  process.exit(1);
}

const dirs = pageDirs(ROOT);
for (const dir of dirs) {
  copyFileSync(join(dir, 'index.html'), `${dir}.html`);
}
console.log(
  `[flat-html] wrote ${dirs.length} pages: ` +
    dirs.map((d) => `/${relative(ROOT, d).split(sep).join('/')}.html`).join(', '),
);
