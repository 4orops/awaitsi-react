/**
 * Serves build/client the way Netlify does, for the Playwright tests:
 *  - files that exist are served as-is
 *  - /pricing → build/client/pricing.html if it exists (written by scripts/flat-html.mjs)
 *  - /pricing with only pricing/index.html → 301 to /pricing/ (what Netlify does)
 *  - /pricing/ → build/client/pricing/index.html
 *  - anything else → __spa-fallback.html with status 404 (netlify.toml's last rule)
 *  - /api/* is proxied to the local API (server.mjs on port 3001)
 * `vite preview` cannot be used: it answers every page URL with the home page's HTML.
 */
import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('build/client');
const PORT = Number(process.env.PORT ?? 5173);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.json': 'application/json',
};

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function send(res, path, status = 200) {
  res.writeHead(status, { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      const upstream = http.request(
        { host: '127.0.0.1', port: 3001, path: req.url, method: req.method, headers: req.headers },
        (up) => {
          res.writeHead(up.statusCode ?? 502, up.headers);
          up.pipe(res);
        },
      );
      upstream.on('error', () => {
        res.writeHead(502);
        res.end();
      });
      req.pipe(upstream);
      return;
    }
    const pathname = decodeURIComponent(url.pathname);
    const target = normalize(join(ROOT, pathname));
    if (!target.startsWith(ROOT)) return send(res, join(ROOT, '__spa-fallback.html'), 404);
    if (isFile(target)) return send(res, target);
    if (pathname.endsWith('/')) {
      if (isFile(join(target, 'index.html'))) return send(res, join(target, 'index.html'));
    } else {
      if (isFile(`${target}.html`)) return send(res, `${target}.html`);
      if (isFile(join(target, 'index.html'))) {
        res.writeHead(301, { Location: `${pathname}/${url.search}` });
        return res.end();
      }
    }
    send(res, join(ROOT, '__spa-fallback.html'), 404);
  })
  .listen(PORT, () => console.log(`serving build/client on http://localhost:${PORT}`));
