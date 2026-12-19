/**
 * Serves build/client the way Netlify does, for the Playwright tests:
 *  - /pricing → build/client/pricing/index.html (pre-rendered page)
 *  - files that exist are served as-is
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

function file(path) {
  try {
    const s = statSync(path);
    if (s.isFile()) return path;
    if (s.isDirectory()) return file(join(path, 'index.html'));
  } catch {
    /* not found */
  }
  return null;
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
    const target = normalize(join(ROOT, decodeURIComponent(url.pathname)));
    const found = target.startsWith(ROOT) ? file(target) : null;
    if (found) return send(res, found);
    send(res, join(ROOT, '__spa-fallback.html'), 404);
  })
  .listen(PORT, () => console.log(`serving build/client on http://localhost:${PORT}`));
