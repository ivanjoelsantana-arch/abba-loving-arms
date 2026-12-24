// stamp.mjs: stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { cpSync, mkdirSync, writeFileSync, copyFileSync, readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const c = { ...config, img: true };
const out = `dist/${c.slug}`;
mkdirSync(`${out}/_shared`, { recursive: true });
const template = c.style === 'H' ? './templates/embrace/page.mjs' : c.style === 'C' ? './templates/cursor.mjs' : './templates/spine.mjs';
const mod = await import(template);
writeFileSync(`${out}/index.html`, mod.page(c));
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
copyFileSync('engine/premium2.css', `${out}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `${out}/_shared/premium2.js`);
if (c.style === 'H') {
  copyFileSync('templates/embrace/embrace.css', `${out}/_shared/embrace.css`);
  copyFileSync('templates/embrace/embrace.js', `${out}/_shared/embrace.js`);
  cpSync('templates/embrace/vendor', `${out}/_shared`, { recursive: true });  // animation libraries and fonts
  mkdirSync(`${out}/assets`, { recursive: true });
  const src = `work/${c.slug}/photos`;
  for (const f of readdirSync(src)) if (/\.(webp|jpg|svg)$/.test(f)) copyFileSync(`${src}/${f}`, `${out}/assets/${f}`);
  writeFileSync(`${out}/assets/icon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-268 -208 536 536"><path fill="#3B1A5C" d="${mod.logo.purple}"/><path fill="#BF9447" d="${mod.logo.gold}"/></svg>`);
}
// version each script, style, backdrop and the link picture by its content, so nothing keeps an old copy after an edit
const file = `${out}/index.html`;
writeFileSync(file, readFileSync(file, 'utf8').replace(/(?<=")([^"]*?)(_shared\/[\w.]+|assets\/(?:bg-[\w.-]+|link-card\.jpg))"/g, (_, base, f) =>
  `${base}${f}?v=${createHash('md5').update(readFileSync(`${out}/${f}`)).digest('hex').slice(0, 8)}"`));
console.log(`stamped ${out}/index.html`);
