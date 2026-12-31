// photos.mjs: crops + grades the real photos once -> work/<slug>/photos/*.webp
// crop = [x, y, w, h] in source pixels. The grade is colour only; nobody's face is retouched.
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, rmSync } from 'node:fs';
import config from '../../site.config.mjs';

const SRC = '..';
const OUT = `work/${config.slug}/photos`;
const GRADE = 'eq=saturation=0.9:contrast=1.04:gamma=1.01,colorbalance=rs=0.02:bs=0.045:rm=0.012:bm=0.012:rh=0.012:bh=-0.018';

export const PHOTOS = {
  embrace:   { file: 'PHOTO-2026-12-23-10-41-31 4.jpg', crop: [0, 0, 1600, 1200], w: 1600 },
  magdalena:    { file: 'PHOTO-2026-07-10-08-21-50.jpg',   crop: [0, 133, 1067, 1067], w: 1067 },
  company:   { file: 'PHOTO-2026-12-23-10-41-31 5.jpg', crop: [213, 231, 1190, 969], w: 1190 },
  party:     { file: 'PHOTO-2026-09-11-09-19-28.jpg',   crop: [0, 53, 1200, 1422], w: 1200 },
  outing:    { file: 'PHOTO-2026-09-11-09-17-28.jpg',   crop: [0, 180, 1200, 1400], w: 1200 },
  drawing:   { file: 'PHOTO-2026-07-16-08-22-05.jpg',   crop: [0, 60, 1536, 1900], w: 1200 },
  garden:    { file: 'PHOTO-2026-07-06-13-03-53.jpg',   crop: [578, 267, 1022, 933], w: 1022 },
  flowers:   { file: 'PHOTO-2026-12-23-10-41-32.jpg',   crop: [0, 267, 900, 1049], w: 900 },
  bingo:     { file: 'PHOTO-2026-12-30 bingo, background softened.jpg', crop: [0, 370, 1060, 1183], w: 1060 },   // the room behind her is softened so nobody else can be recognised
  judge:     { file: 'PHOTO-2026-12-30 garden.jpg',     crop: [200, 130, 800, 1000], w: 800 },
  couple:    { file: 'PHOTO-2026-12-23-10-41-31 6.jpg', crop: [36, 285, 953, 860], w: 953 },
};

mkdirSync(OUT, { recursive: true });
for (const [name, p] of Object.entries(PHOTOS)) {
  const out = `${OUT}/${name}.webp`;
  if (existsSync(out) && !process.argv.includes('--force')) continue;
  const [x, y, w, h] = p.crop, tmp = `${OUT}/${name}.png`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${SRC}/${p.file}`, '-frames:v', '1', '-update', '1',
    '-vf', `crop=${w}:${h}:${x}:${y},scale=${p.w}:-2:flags=lanczos,${GRADE}`, tmp]);
  execFileSync('cwebp', ['-quiet', '-q', '84', tmp, '-o', out]);
  rmSync(tmp);
  console.log('photo', name);
}
