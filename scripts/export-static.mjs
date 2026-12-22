// Static export of the Next app for Cloudflare static assets.
// usage: npm run export:static
// Default build stays `output: 'standalone'`. The export needs a few source changes; they are applied here and reverted afterwards:
//  - tool route: force-dynamic -> force-static
//  - middleware removed (the "/" -> "/ko/" redirect lives in public/_redirects)
//  - robots/sitemap metadata routes forced static
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
const root = process.cwd();
const rd = (f) => fs.readFileSync(f, 'utf8');
const toolPage = 'src/app/[locale]/tools/[tool]/page.tsx';
const touched = [toolPage, 'src/middleware.ts', 'src/app/robots.ts', 'src/app/sitemap.ts'];
const originals = touched.filter((f) => fs.existsSync(f)).map((f) => [f, fs.readFileSync(f)]);
try {
  fs.writeFileSync(toolPage, rd(toolPage).replace("export const dynamic = 'force-dynamic';", "export const dynamic = 'force-static';\nexport const dynamicParams = false;"));
  if (fs.existsSync('src/middleware.ts')) fs.rmSync('src/middleware.ts');
  for (const f of ['src/app/robots.ts', 'src/app/sitemap.ts']) {
    const s = rd(f); if (!s.includes("dynamic = 'force-static'")) fs.writeFileSync(f, s + "\nexport const dynamic = 'force-static';\n");
  }
  fs.rmSync('out', { recursive: true, force: true });
  execSync('npx next build', { stdio: 'inherit', env: { ...process.env, STATIC_EXPORT: '1', NEXT_TELEMETRY_DISABLED: '1' } });
} finally {
  for (const [f, b] of originals) fs.writeFileSync(f, b);
}

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

// Chunk folders are named after routes ("app/[locale]/..."). A copy of the site made from its URLs stores them as a literal
// "%5Blocale%5D" folder, which is then only reachable double-encoded, so the page chunks 404 (live, 2026-12-22).
// Bracket-free folder names cannot be mis-encoded by any copy or upload step.
const plain = (s) => s.replace(/%5B|%5D|\[|\]/gi, '');
const appChunks = path.join('out', '_next', 'static', 'chunks', 'app');
for (const f of walk(appChunks)) {
  const to = path.join(appChunks, plain(path.relative(appChunks, f)));
  if (to !== f) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.renameSync(f, to); }
}
for (const d of fs.readdirSync(appChunks)) if (/[[\]]/.test(d)) fs.rmSync(path.join(appChunks, d), { recursive: true });
for (const f of walk('out').filter((x) => /\.(html|txt|js)$/.test(x))) {
  const s = rd(f);
  let n = s.replace(/static\/chunks\/app\/[^"'\\\s]+?\.js/g, plain);
  // The root layout is shared by every locale, so the document language is set per folder here.
  if (path.relative('out', f).split(path.sep)[0].replace(/\.(html|txt)$/, '') === 'en') n = n.replace('<html lang="ko"', '<html lang="en"').replace(/(\\?"html\\?",null,\{\\?"lang\\?":\\?")ko/g, '$1en');
  if (n !== s) fs.writeFileSync(f, n);
}

// Every /_next file named in a page or chunk must exist, and each locale needs a home page.
const missing = new Set();
let refs = 0;
for (const f of walk('out').filter((x) => /\.(html|txt|js)$/.test(x))) {
  for (const m of rd(f).matchAll(/static\/(?:chunks|css|media)\/[^"'\\\s)]+?\.(?:js|css|woff2)\b/g)) {
    refs += 1;
    if (!fs.existsSync(path.join('out', '_next', decodeURI(m[0])))) missing.add(`${f} -> ${m[0]}`);
  }
}
for (const p of ['404.html', 'ko/index.html', 'en/index.html', 'ko/privacy/index.html', '_redirects']) if (!fs.existsSync(path.join('out', p))) missing.add(p);
if (missing.size) { console.error('missing files:\n' + [...missing].join('\n')); process.exit(1); }
console.log(`exported to ${root}/out: ${refs} asset references, 0 missing`);
