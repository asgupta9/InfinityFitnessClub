# Image credits & licenses

Record of every externally sourced image used on the site. Club-photography
files under `public/images/gallery/` are the club's own — all rights reserved,
no external license applies.

## `public/images/cards/cold-plunge.webp`

Used on: **Recovery Suite** facility card (facilities section).

| | |
|---|---|
| Source | Pexels — <https://www.pexels.com/photo/shirtless-man-on-a-frozen-lake-14815629/> |
| Photographer | Olavi Anttila |
| License | [Pexels License](https://www.pexels.com/license/) — free for commercial use, attribution not required |
| Retrieved | 2026-12-03 |
| Processing | resized to 1600px wide, re-encoded webp q82 (original 1800×1338 JPEG) |

License constraints observed:

- Commercial use on this marketing site is explicitly permitted.
- Attribution is not required, but the source is recorded here regardless.
- No false endorsement is implied: the photo is generic card imagery, the
  subject does not endorse the club, and no third-party brands are visible.
- The file is not redistributed as stock and not used in a trademark.
- The pictured person is not depicted in a bad light.

## Rejected candidates (kept out of the repo)

| Candidate | License | Why rejected |
|---|---|---|
| Unsplash — "a man with a beard is in a tub of ice" (Rory McKeever) | Unsplash License (free commercial) | Valid license, but B&W grimace tone off-brand; subject not athletic |
| Pexels — cryotherapy chamber (CryoBuilt Everest) | Pexels License | Third-party brand visible across frame (mask, gloves, chamber) → trademark / false-endorsement risk; cryotherapy ≠ cold plunge |

Note: an exact "bodybuilder in a cold plunge tub" photograph was not found on
any free-license stock library (Unsplash, Pexels, Pixabay searched). That
combination exists only on paid stock (iStock / Shutterstock / Adobe Stock).

## `public/images/reels/*.webp`

Used on: **Watch** coverflow carousel — poster frames for the club's own
Instagram reels (served as card faces / player backdrops).

| | |
|---|---|
| Source | The club's own Instagram posts (owner-selected URLs — see `lib/site.ts` `reelUrls`) |
| Retrieved | 2026-12-03 via Instagram's `og:image` for each post |
| Processing | cropped to 9:16 card ratio (720×1280), re-encoded webp q82 |
| Rights | The club's own content, used with the owner's instruction. The Zumba poster (DYuvp-2zOEo) was excluded at the owner's request. |

## `public/videos/reels/*.mp4`

Used on: **Watch** coverflow carousel — self-hosted muted reel videos (replaced
Instagram embeds, which cannot inline-play on mobile).

| | |
|---|---|
| Source | The club's own Instagram reels (owner-supplied URLs — `lib/site.ts` `reelUrls`) |
| Retrieved | 2026-12-03 from the public Instagram embed data of each post |
| Rights | The club's own content, used with the owner's instruction. Always muted on-site (site rule: no music). |

## `public/images/brand/icon-*.png`, `apple-icon-180.png`

Used on: browser tab favicon + iOS home-screen icon.

| | |
|---|---|
| Source | Generated from `logo-gold.png` (the club's own logo) — dark #0a0908 rounded tile + centered gold logo |
| Processing | `scripts/process-images.mjs` §6 (`sharp`), 32/180/192/512px |
| Rights | The club's own brand mark. |

## Reviews section text

Used on: **Reviews** section.

| | |
|---|---|
| Source | Real reviews scraped verbatim from the club's public Google Maps place page (5★ only), 2026-12-03 |
| Rights | Quoted word-for-word (incl. typos/emojis) with attribution and date — no edits, no fabricated quotes (site hard rule). Topic chips are Google's own review keywords with their real counts. |
