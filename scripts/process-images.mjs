/**
 * Infinity Fitness Club — asset pipeline
 * - Gallery HDRs (6183x4122) -> hero/grid/thumb WebP variants
 * - Logo & brand marks -> transparent PNG (white matte removed) for dark theme
 * - Founder portrait -> optimized WebP
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const GALLERY_SRC = path.resolve(ROOT, "..", "Gallery");
const LEGACY_SRC = path.resolve(ROOT, "..", "source-repo", "assets", "images");
const OUT = path.join(ROOT, "public", "images");

const out = (p) => path.join(OUT, p);
await mkdir(out("gallery"), { recursive: true });
await mkdir(out("brand"), { recursive: true });

/**
 * Remove a white JPEG matte -> clean RGBA.
 * Flood-fill from the borders so only background white becomes transparent;
 * interior light-gold detail (thin glyph strokes) is preserved.
 */
async function deWhite(src, dest, { width = 1024, hi = 244, featherLo = 190 } = {}) {
  const img = sharp(src).resize({ width, withoutEnlargement: true }).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, px = W * H;

  const whiteness = new Uint8Array(px);
  for (let i = 0; i < px; i++) whiteness[i] = Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);

  // BFS flood of "white-ish" pixels reachable from the border
  const removed = new Uint8Array(px);
  const queue = new Int32Array(px);
  let head = 0, tail = 0;
  const push = (p) => { if (!removed[p] && whiteness[p] >= hi) { removed[p] = 1; queue[tail++] = p; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (head < tail) {
    const p = queue[head++], x = p % W, y = (p / W) | 0;
    if (x > 0) push(p - 1);
    if (x < W - 1) push(p + 1);
    if (y > 0) push(p - W);
    if (y < H - 1) push(p + W);
  }

  for (let i = 0; i < px; i++) {
    const o = i * 4;
    let a;
    if (removed[i]) {
      a = 0;
    } else if (whiteness[i] > featherLo) {
      // feather only the seam band between matte and artwork
      const x = i % W, y = (i / W) | 0;
      let seam = false;
      for (let dy = -2; dy <= 2 && !seam; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < W && ny >= 0 && ny < H && removed[ny * W + nx]) { seam = true; break; }
        }
      }
      a = seam ? Math.round(255 * (1 - (whiteness[i] - featherLo) / (255 - featherLo))) : 255;
    } else {
      a = 255;
    }
    if (a === 0) {
      data[o] = data[o + 1] = data[o + 2] = 0;
    } else if (a < 255) {
      // undo white matte: observed = a*fg + (1-a)*255
      const af = a / 255;
      data[o] = Math.min(255, Math.max(0, Math.round((data[o] - (1 - af) * 255) / af)));
      data[o + 1] = Math.min(255, Math.max(0, Math.round((data[o + 1] - (1 - af) * 255) / af)));
      data[o + 2] = Math.min(255, Math.max(0, Math.round((data[o + 2] - (1 - af) * 255) / af)));
    }
    data[o + 3] = a;
  }
  await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(dest);
  console.log("de-white ->", dest);
}

// 1) Gallery: hero 2560w, grid 1440w, thumb 800w (WebP)
// Source order is PINNED: gym-NN numbers are referenced across the site
// (gallery exclusions, hero slides, feature cards), so a directory listing
// must never renumber them. Append new shots at the end.
const galleryShots = [
  "DSC07376-HDR.jpg.jpeg", // gym-01
  "DSC07382-HDR.jpg.jpeg", // gym-02
  "DSC07390-HDR.jpg.jpeg", // gym-03
  "DSC07391-HDR.jpg.jpeg", // gym-04 — off the gallery wall per owner 2026-12-10 (still hero + Group Studio card)
  "DSC07394-HDR.jpg.jpeg", // gym-05 — off the gallery wall per owner 2026-12-10
  "DSC07397-HDR.jpg.jpeg", // gym-06
  "DSC07400-HDR.jpg.jpeg", // gym-07 — washroom shot, kept off the site per owner
  "DSC07406-HDR.jpg.jpeg", // gym-08 — washroom shot, kept off the site per owner
  "DSC07415-HDR.jpg.jpeg", // gym-09
  "DSC07418-HDR.jpg.jpeg", // gym-10
  "DSC07424-HDR.jpg.jpeg", // gym-11
  "DSC07379-HDR.jpg.jpeg", // gym-12 — added 2026-12-09
  "DSC07414-HDR.jpg.jpeg", // gym-13 — added 2026-12-09
  "IMG_0370.JPG.jpeg", // gym-14 — added 2026-12-10
  "IMG_0371.JPG.jpeg", // gym-15 — added 2026-12-10
  "IMG_0372.JPG.jpeg", // gym-16 — added 2026-12-10
];
let idx = 0;
for (const file of galleryShots) {
  idx += 1;
  const base = `gallery/gym-${String(idx).padStart(2, "0")}`;
  const src = sharp(path.join(GALLERY_SRC, file)).rotate(); // honor EXIF
  await src.clone().resize({ width: 2560, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out(`${base}-hero.webp`));
  await src.clone().resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out(`${base}.webp`));
  await src.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 76 }).toFile(out(`${base}-thumb.webp`));
  console.log("gallery ->", base);
}

// 2) Logo -> transparent PNG (dark-theme ready) + favicon-size variant
await deWhite(path.join(LEGACY_SRC, "logo.jpeg"), out("brand/logo-gold.png"), { width: 1200 });
await deWhite(path.join(LEGACY_SRC, "logo.jpeg"), out("brand/logo-gold-sm.png"), { width: 320 });

// 3) Founder portrait
await sharp(path.join(LEGACY_SRC, "faisalfounder.jpeg"))
  .rotate()
  .resize({ width: 1400, withoutEnlargement: true })
  .webp({ quality: 84 })
  .toFile(out("founder.webp"));
console.log("founder ->", out("founder.webp"));

// 4) Equipment brand marks -> dark-on-transparent PNGs for light partner tiles.
//    Sources mix three cases, each handled explicitly:
//    - Tunturi: official wordmark from the web (dark/grey on transparent) -> resize
//    - Impulse: dark art on transparent -> resize
//    - Fitline: self-contained dark box logo -> resize only (never de-matte, the
//      white text inside the box would be eaten)
//    - Viva Fitness: WHITE art on transparent -> invert RGB to dark, keep alpha
//    - California Fitness: dark art on opaque WHITE -> flood de-matte
async function invertToDark(srcFile, dest, { width = 480, color = [35, 32, 25] } = {}) {
  const img = sharp(srcFile).resize({ width, withoutEnlargement: true }).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const px = info.width * info.height;
  for (let i = 0; i < px; i++) {
    const o = i * 4;
    data[o] = color[0];
    data[o + 1] = color[1];
    data[o + 2] = color[2]; // alpha untouched: original coverage preserved
  }
  await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(dest);
  console.log("invert-dark ->", dest);
}

async function resizeOnly(srcFile, dest, { width = 480 } = {}) {
  await sharp(srcFile).resize({ width, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(dest);
  console.log("resize ->", dest);
}

// Tunturi: official logo fetched from tunturi.com (see docs/02-DECISIONS.md D14)
await resizeOnly("/tmp/brandlogos/tunturi-official.png", out("brand/tunturi.png"), { width: 560 });
await resizeOnly(path.join(LEGACY_SRC, "impulse_image.avif"), out("brand/impulse.png"));
await resizeOnly(path.join(LEGACY_SRC, "fitline_images.png"), out("brand/fitline.png"));
await invertToDark(path.join(LEGACY_SRC, "vivafitness_image.png"), out("brand/vivafitness.png"));
await deWhite(path.join(LEGACY_SRC, "californiafitness_image.png"), out("brand/californiafitness.png"), {
  width: 480,
  hi: 242,
  featherLo: 190,
});

// 5) Faisal journey collage extras (owner-supplied, 2026-12-03)
for (const [src, dest] of [
  ["IMG_7238.JPG.jpeg", "faisal/faisal-05.webp"],
  ["IMG_7234.JPG.jpeg", "faisal/faisal-06.webp"],
]) {
  await sharp(path.join(GALLERY_SRC, src))
    .rotate()
    .resize({ width: 1000, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out(dest));
  console.log(src, "->", out(dest));
}

// 6) Tab/app icons: dark rounded tile + centered gold logo (2026-12-03)
async function makeIcon(size, dest, { radius = Math.round(size * 0.2), logoScale = 0.68 } = {}) {
  const logo = await sharp(out("brand/logo-gold.png"))
    .resize({ width: Math.round(size * logoScale) })
    .png()
    .toBuffer();
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="white"/></svg>`
  );
  const composed = await sharp({
    create: { width: size, height: size, channels: 4, background: { r: 10, g: 9, b: 8, alpha: 1 } },
  })
    .composite([{ input: logo, gravity: "centre" }])
    .png()
    .toBuffer();
  await sharp(composed).joinChannel(mask).png({ compressionLevel: 9 }).toFile(dest);
  console.log("icon ->", dest);
}
await makeIcon(32, out("brand/icon-32.png"), { radius: 7 });
await makeIcon(192, out("brand/icon-192.png"));
await makeIcon(512, out("brand/icon-512.png"));
await makeIcon(180, out("brand/apple-icon-180.png"), { radius: 0 });

console.log("DONE");
