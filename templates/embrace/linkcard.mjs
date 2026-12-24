// linkcard.mjs: the picture people see when the website link is sent in a text, WhatsApp or Facebook
// -> work/<slug>/photos/link-card.jpg (1200 x 630). Drawn once with Chrome; run with --force to redraw.
// Few words on purpose: in a text message this is only about 300 points wide, and the title sits right under it.
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import config from '../../site.config.mjs';
import { logo } from './page.mjs';

const OUT = `work/${config.slug}/photos`, file = `${OUT}/link-card.jpg`;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (existsSync(file) && !process.argv.includes('--force')) process.exit(0);

const url = f => pathToFileURL(resolve(OUT, f)).href;
const foil = (id, box) => `<linearGradient id="${id}" ${box}><stop offset="0" stop-color="oklch(.67 .11 76)"/><stop offset=".22" stop-color="oklch(.87 .085 86)"/><stop offset=".42" stop-color="oklch(.73 .108 81)"/><stop offset=".62" stop-color="oklch(.91 .07 88)"/><stop offset=".85" stop-color="oklch(.73 .108 81)"/><stop offset="1" stop-color="oklch(.87 .085 86)"/></linearGradient>`;
const curve = 'M676 -6C552 128 540 402 712 636';                    // the photo's edge, bent like the arms in the logo
const photo = { x: 474, y: -14, w: 876 };                            // both faces clear of the edge
const mark = { x: 290, y: 315, h: 500 };                             // centred in the purple
const k = mark.h / 528;

const html = `<!doctype html><meta charset="utf-8"><style>
*{margin:0}body{position:relative;width:1200px;height:630px;overflow:hidden;background:oklch(.2 .08 302)}
.silk{position:absolute;inset:-50px;background:url("${url('bg-silk-purple.webp')}") 22% 40%/150% auto;filter:blur(9px) saturate(1.12)}
.shade{position:absolute;inset:0;background:radial-gradient(46% 76% at 24% 50%,oklch(.27 .11 303 / .62),oklch(.17 .068 301 / .8))}
svg{position:absolute;inset:0}</style>
<div class="silk"></div><div class="shade"></div>
<svg width="1200" height="630" viewBox="0 0 1200 630"><defs>
${foil('gold', 'gradientUnits="userSpaceOnUse" x1="-250" y1="-200" x2="250" y2="320"')}
${foil('edge', 'x1="0" y1="0" x2="0" y2="1"')}
<clipPath id="win"><path d="${curve}L1206 636L1206 -6Z"/></clipPath>
<filter id="soft" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="16"/></filter></defs>
<path d="${curve}" fill="none" stroke="oklch(.1 .04 301 / .7)" stroke-width="26" filter="url(#soft)"/>
<g clip-path="url(#win)"><image href="${url('embrace.webp')}" x="${photo.x}" y="${photo.y}" width="${photo.w}" height="${photo.w * .75}"/></g>
<path d="${curve}" fill="none" stroke="url(#edge)" stroke-width="8"/>
<g transform="translate(${mark.x} ${mark.y}) scale(${k}) translate(0 -60)"><path fill="oklch(.985 .008 308)" d="${logo.purple}"/><path fill="url(#gold)" d="${logo.gold}"/><path fill="oklch(.985 .008 308)" d="${logo.word}"/></g>
</svg>`;

const tmp = resolve(OUT, 'link-card.html'), png = resolve(OUT, 'link-card.png');
writeFileSync(tmp, html);
execFileSync(CHROME, ['--headless=new', '--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=2',
  '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(tmp).href], { stdio: 'ignore' });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1200:630:flags=lanczos', '-q:v', '2', '-frames:v', '1', '-update', '1', file]);
rmSync(tmp); rmSync(png);
console.log('link card drawn');
