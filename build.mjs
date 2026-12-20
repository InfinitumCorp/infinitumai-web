// Zero-dependency static build: renders src/pages into public/.
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { layout, SITE } from './src/layout.mjs';
import { home } from './src/pages/home.mjs';
import { architect } from './src/pages/architect.mjs';
import { modelsIndex, modelPages } from './src/pages/models.mjs';
import { research, company, notFound } from './src/pages/more.mjs';

const out = 'public';
rmSync(out, { recursive: true, force: true });
cpSync('src/assets', join(out, 'assets'), { recursive: true });

const pages = [home, architect, modelsIndex, ...modelPages, research, company, notFound];
for (const p of pages) {
  const file = p.file || (p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`);
  const dest = join(out, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, layout(p));
}

const urls = pages.filter((p) => !p.file).map((p) => `  <url><loc>${SITE}${p.path === '/' ? '' : p.path}</loc></url>`);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into ${out}/ (analytics ${process.env.AMPLITUDE_API_KEY ? 'on' : 'off: no AMPLITUDE_API_KEY'})`);
