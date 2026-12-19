// Checks every internal link, image and anchor in dist/ after a build.
// Usage: npm run build && npm run check:links
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const pages = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) pages.push(full);
  }
})(DIST);

const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = fs.readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath);
  const direct = path.join(DIST, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const index = path.join(DIST, clean, 'index.html');
  return fs.existsSync(index) ? index : null;
}

let problems = 0;
let checked = 0;
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const rel = '/' + path.relative(DIST, page);
  for (const match of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    const raw = match[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|data:|javascript:|\/\/)/.test(raw)) continue;
    checked++;
    const [beforeHash, hash] = raw.split('#');
    const [urlPath] = beforeHash.split('?');
    const target = urlPath === '' ? page : urlPath.startsWith('/') ? resolve(urlPath) : resolve(path.join(path.dirname(rel), urlPath));
    if (!target) {
      console.log(`BROKEN  ${rel}  →  ${raw}`);
      problems++;
    } else if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) {
      console.log(`ANCHOR  ${rel}  →  ${raw}`);
      problems++;
    }
  }
}
console.log(`${pages.length} pages, ${checked} internal links checked, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
