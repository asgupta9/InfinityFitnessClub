/**
 * Chroma-based white-matte removal for the gold logo.
 * Gold = high chroma (warm) -> keep. White/gray bg + shadows + enclosed whites
 * = low chroma bright -> transparent. Semi-gold edge blends get partial alpha
 * AND color unmixing (removes the white haze the old flood-fill left behind).
 * Run: node /tmp/logo-matte.mjs   (cwd = infinity-fitness-web)
 */
import sharp from "sharp";

const SRC = "scripts/source-assets/logo.jpeg";
const OUT = "/Users/akash/Documents/InfinityFitnessClubs/infinity-fitness-web/public/images/brand";

const W = 1200;
const { data, info } = await sharp(SRC)
  .resize({ width: W })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const px = info.width * info.height;
const out = Buffer.alloc(px * 4);

for (let i = 0; i < px; i++) {
  const o = i * 4;
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const chroma = mx - mn;
  let a;
  if (chroma >= 55) {
    a = 255; // solid gold / dark bronze outlines
  } else if (chroma <= 22 && mn >= 110) {
    a = 0; // white bg, enclosed whites, gray drop-shadows
  } else if (chroma <= 22) {
    a = 0; // dark desaturated noise (invisible on dark bg anyway)
  } else {
    // gold<->white edge blends: ramp alpha with chroma
    a = Math.round(255 * (chroma - 22) / 33);
    if (a > 255) a = 255;
  }
  if (a === 255) {
    out[o] = r; out[o + 1] = g; out[o + 2] = b; out[o + 3] = 255;
  } else if (a === 0) {
    out[o] = 0; out[o + 1] = 0; out[o + 2] = 0; out[o + 3] = 0;
  } else {
    // unmix the white matte so semi-transparent edges keep golden colour
    const af = a / 255;
    out[o] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - af)) / af)));
    out[o + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - af)) / af)));
    out[o + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - af)) / af)));
    out[o + 3] = a;
  }
}

await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/logo-gold.png`);
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .resize({ width: 320 })
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/logo-gold-sm.png`);

// verification composite on the site's dark ink colour
const ink = { r: 10, g: 9, b: 8 };
const check = await sharp({ create: { width: 600, height: 600, channels: 3, background: ink } })
  .composite([{ input: await sharp(`${OUT}/logo-gold.png`).resize(560).png().toBuffer(), gravity: "centre" }])
  .png()
  .toFile("/tmp/logo-check.png");
console.log("done", info.width + "x" + info.height, "-> logo-gold.png + logo-gold-sm.png + /tmp/logo-check.png");
