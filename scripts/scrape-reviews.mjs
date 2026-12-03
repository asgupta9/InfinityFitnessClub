/**
 * Scrape real Google reviews for Infinity Fitness Club from Google Maps.
 * Prints JSON [{name, meta, rating, text, date}] to stdout.
 * Only public data rendered on the place page is read.
 */
import { chromium } from "playwright";

const URL =
  "https://www.google.com/maps/place/INFINITY+FITNESS+CLUB/@28.1118032,76.8284748,17z/data=!3m1!4b1!4m6!3m5!1s0x390d35b77a40bb2b:0xeda8a70810f5da45!8m2!3d28.1118032!4d76.8284748!16s%2Fg%2F11n52nz36c?entry=ttu";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  userAgent:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  viewport: { width: 1366, height: 1000 },
  locale: "en-US",
});

await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(5000);
for (const t of ["Dismiss", "Accept all", "I agree", "No thanks"]) {
  const b = page.locator(`button:has-text("${t}")`).first();
  if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(1500); }
}
const revTab = page.locator('button:has-text("reviews")').first();
if (await revTab.isVisible().catch(() => false)) { await revTab.click().catch(() => {}); await page.waitForTimeout(3000); }
for (const t of ["Dismiss", "No thanks"]) {
  const b = page.locator(`button:has-text("${t}")`).first();
  if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(1000); }
}

// load ALL reviews: click "More reviews (N)" if present
const more = page.locator('button:has-text("More reviews")').first();
if (await more.isVisible().catch(() => false)) {
  await more.click().catch(() => {});
  await page.waitForTimeout(4000);
  for (const t of ["Dismiss", "No thanks"]) {
    const b = page.locator(`button:has-text("${t}")`).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(1000); }
  }
}

await page.evaluate(() => {
  window.__harvest = { items: [], seen: new Set() };
  window.__harvestNow = () => {
    const H = window.__harvest;
    for (const card of document.querySelectorAll("div.jftiEf[data-review-id]")) {
      const name = card.querySelector(".d4r55")?.textContent?.trim() || "";
      const meta = card.querySelector(".RfnDt")?.textContent?.trim() || "";
      const stars = card.querySelector('span.kvMYJc[aria-label*="star" i]')?.getAttribute("aria-label") || "";
      const rating = Number(stars.match(/(\d)/)?.[1] || 0);
      const date = card.querySelector(".rsqaWe")?.textContent?.trim() || "";
      const text = card.querySelector(".wiI7pd")?.textContent?.trim() || "";
      const key = card.getAttribute("data-review-id");
      if (name && text && rating === 5 && !H.seen.has(key)) {
        H.seen.add(key);
        H.items.push({ name, meta, rating, text, date });
      }
    }
    return H.items.length;
  };
});

for (let i = 0; i < 40; i++) {
  // expand truncated texts
  await page.evaluate(() => {
    for (const card of document.querySelectorAll("div.jftiEf[data-review-id]")) {
      for (const b of card.querySelectorAll("button")) {
        if ((b.textContent || "").trim().startsWith("More")) b.click();
      }
    }
  });
  await page.waitForTimeout(300);
  await page.evaluate(() => window.__harvestNow());
  // scroll the REAL scrollable ancestor of the review cards
  await page.evaluate(() => {
    const card = document.querySelector("div.jftiEf[data-review-id]");
    let el = card;
    while (el) {
      el = el.parentElement;
      if (el && el.scrollHeight > el.clientHeight + 20) { el.scrollTop = el.scrollHeight; break; }
    }
  });
  await page.waitForTimeout(650);
}

const result = await page.evaluate(() => window.__harvest.items);
console.log(JSON.stringify(result, null, 2));
console.error(`Collected ${result.length} five-star reviews`);
await browser.close();
