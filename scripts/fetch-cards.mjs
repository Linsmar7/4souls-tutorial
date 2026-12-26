import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const manifest = JSON.parse(
  fs.readFileSync(new URL('./card-manifest.json', import.meta.url), 'utf8')
);
const outBase = path.resolve(process.cwd(), 'public', 'cards');

fs.mkdirSync(path.join(outBase, 'backs'), { recursive: true });
fs.mkdirSync(path.join(outBase, 'pt'), { recursive: true });
fs.mkdirSync(path.join(outBase, 'en'), { recursive: true });

const sheetCache = new Map();

async function getSheet(url) {
  if (sheetCache.has(url)) return sheetCache.get(url);
  const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  sheetCache.set(url, buf);
  return buf;
}

// 1. Deck backs
for (const [key, url] of Object.entries(manifest.backs)) {
  const target = path.join(outBase, 'backs', `${key}.webp`);
  if (fs.existsSync(target)) continue;
  const buf = await getSheet(url);
  await sharp(buf).resize({ width: 300 }).webp({ quality: 82 }).toFile(target);
}

// 2. PT-BR & EN cards
for (const lang of ['pt', 'en']) {
  for (const [id, spec] of Object.entries(manifest[lang])) {
    const target = path.join(outBase, lang, `${id}.webp`);
    if (fs.existsSync(target)) continue;
    const buf = await getSheet(spec.url);
    const meta = await sharp(buf).metadata();
    const col = spec.idx % spec.w;
    const row = Math.floor(spec.idx / spec.w);
    const cellW = Math.floor(meta.width / spec.w);
    const cellH = Math.floor(meta.height / spec.h);
    await sharp(buf)
      .extract({ left: col * cellW, top: row * cellH, width: cellW, height: cellH })
      .resize({ width: 340 })
      .webp({ quality: 82 })
      .toFile(target);
  }
}

console.log('Cards ready in public/cards!');
