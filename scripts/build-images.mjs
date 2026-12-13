/**
 * Image pipeline: unifies all photography into one warm editorial grade and emits
 * responsive WebP + JPEG sizes into public/img/.
 *
 * Source photos live in image-search/ (third-party) and public/img/raw/ (generated).
 * Run: node scripts/build-images.mjs
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'public/img');
const LQIP = {};

/** name: [relative source, aspect ratio (w/h), focal bias 0..1] */
const SOURCES = {
  // hero + ambience
  'hero-bakery': 'image-search/artisan-bakery-croissants-pastries-warm--1.jpg',
  'hero-shop': 'image-search/cozy-bakery-interior-wooden-shelves-brea-2.jpg',
  'bakers-hands': 'image-search/bakery-baker-shaping-dough-croissant-lam-3.jpg',
  'bakers-lamination': 'image-search/bakery-baker-shaping-dough-croissant-lam-1.webp',
  'kneading-dough': 'image-search/baker-kneading-dough-hands-flour-bakery--3.jpg',
  'ingredients-flour': 'public/img/raw/ingredients-flatlay.jpg',
  'rural-sourdough': 'image-search/sourdough-bread-loaf-rustic-artisan-1.jpg',
  'team-zoya': 'public/img/raw/team-zoya.jpg',
  'team-mikhail': 'public/img/raw/team-mikhail.jpg',
  'team-anya': 'public/img/raw/team-anya.jpg',

  // products
  'croissant-butter': 'public/img/raw/butter-croissant.png',
  'croissant-almond': 'public/img/raw/almond-croissant.png',
  'croissant-chocolate': 'public/img/raw/pain-au-chocolat.png',
  'croissant-raspberry': 'public/img/raw/raspberry-croissant.png',
  'bun-cinnamon': 'public/img/raw/cinnamon-bun.png',
  'bun-poppy': 'public/img/raw/poppy-bun.png',
  'bun-cardamom': 'public/img/raw/cardamom-bun.png',
  'bun-cheese': 'public/img/raw/cheese-bun.png',
  'pie-apple': 'public/img/raw/apple-pie.png',
  'pie-berry': 'image-search/berry-tart-galette-pastry-2.jpg',
  'pie-quiche': 'image-search/quiche-slice-savory-tart-bakery-1.jpg',
  'pie-lemon': 'image-search/lemon-meringue-tart-slice-bakery-1.jpg',
  'bread-sourdough': 'image-search/sourdough-bread-loaf-rustic-artisan-3.jpg',
  'bread-rye': 'image-search/seeded-rye-bread-loaf-dark-artisan-baker-1.jpg',
  'bread-challah': 'image-search/braided-challah-bread-loaf-3.jpg',
  'cake-chocolate': 'image-search/chocolate-tart-dessert-chocolate-cake-sl-2.jpg',
  'cake-caramel': 'image-search/layer-cake-dessert-cheesecake-slice-4.jpg',
  'cake-cheesecake': 'image-search/layer-cake-dessert-cheesecake-slice-2.jpg',
  'drink-cappuccino': 'image-search/cappuccino-latte-art-ceramic-cup-wooden--3.jpg',
  'drink-chai': 'image-search/cinnamon-chai-latte-cup-glass-cozy-1.jpg',
  'drink-hotchoc': 'image-search/hot-chocolate-cup-marshmallow-cozy-2.jpg',
  'drink-orange': 'image-search/fresh-orange-juice-glass-breakfast-table-2.jpg',
};

/** card crop for the catalogue (4:5 feel), with a slight zoom so food fills the frame */
const CARD = { aspect: 4 / 5, zoom: 1.14, width: [480, 720, 1080] };
const PORTRAIT = { aspect: 1, zoom: 1.02, width: [320, 480, 720], focus: 'top' };
const WIDE = { aspect: 16 / 10, zoom: 1.0, width: [480, 720, 960, 1440, 1920] };

function grade(pipeline) {
  return pipeline
    .rotate()
    .modulate({ brightness: 1.03, saturation: 1.07, hue: 4 })
    .linear(1.05, -5)
    .gamma(1.02);
}

async function emit(name, preset, quality = 82) {
  const src = path.join(root, SOURCES[name]);
  const meta = await sharp(src).metadata();
  const w0 = meta.width ?? 1000;
  const h0 = meta.height ?? 1000;
  // center crop with a gentle zoom, keeping composition centred
  const targetAspect = preset.aspect * preset.zoom;
  let cw = w0;
  let ch = Math.round(w0 / targetAspect);
  if (ch > h0) {
    ch = h0;
    cw = Math.round(h0 * targetAspect);
  }
  const left = Math.round((w0 - cw) / 2);
  const top = preset.focus === 'top' ? Math.round((h0 - ch) * 0.12) : Math.round((h0 - ch) / 2);

  for (const width of preset.width) {
    const height = Math.round(width / preset.aspect);
    const base = sharp(src)
      .extract({ left, top, width: cw, height: ch })
      .resize(width, height, { fit: 'cover', kernel: 'lanczos3' });

    await grade(base.clone()).webp({ quality, effort: 5 }).toFile(path.join(OUT, `${name}-${width}.webp`));
    if (width === preset.width[0]) {
      await grade(base.clone()).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, `${name}-${width}.jpg`));
    }
  }
  // low-quality placeholder (blurred) for smooth progressive loading
  const lqip = await grade(sharp(src).extract({ left, top, width: cw, height: ch }).resize(22))
    .webp({ quality: 38 })
    .toBuffer();
  LQIP[name] = lqip.toString('base64');
  return `${name} ✓`;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const jobs = Object.entries(SOURCES).map(([name]) => {
    const wide = ['hero-bakery', 'hero-shop', 'bakers-hands', 'kneading-dough', 'ingredients-flour'].includes(name);
    const portrait = name.startsWith('team-');
    return emit(name, portrait ? PORTRAIT : wide ? WIDE : CARD).then(console.log);
  });
  await Promise.all(jobs);
  fs.mkdirSync(path.join(root, 'src/data'), { recursive: true });
  fs.writeFileSync(
    path.join(root, 'src/data/lqip.json'),
    JSON.stringify(LQIP, null, 0),
  );
  console.log('images built');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
