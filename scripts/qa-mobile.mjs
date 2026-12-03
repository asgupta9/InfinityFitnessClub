import { chromium } from "playwright";

const URL = process.env.QA_URL ?? "http://localhost:8758/";

/** Mobile QA: overflow, layout viewport, carousel rotation, tap targets. */
async function run() {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  for (const vp of [
    { name: "390", width: 390, height: 844 },
    { name: "360", width: 360, height: 800 },
    { name: "768", width: 768, height: 1024 },
    { name: "1440", width: 1440, height: 900, desktop: true },
  ]) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: !vp.desktop,
      hasTouch: !vp.desktop,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(URL, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(2600);

    const diag = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    const overflowOk = diag.scrollWidth <= diag.clientWidth + 2;

    // rotation + tap checks on the carousel
    await page.evaluate(() => document.querySelector(".coverflow-stage")?.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(1500);
    const counter = () =>
      page.evaluate(() => {
        const spans = [...document.querySelectorAll(".coverflow-stage span")];
        return spans.map((s) => s.textContent).find((t) => t && t.includes("/")) ?? "?";
      });
    const r1 = await counter();
    await page.waitForTimeout(8000);
    const r2 = await counter();
    let tap = "n/a";
    if (!vp.desktop) {
      const centre = await page.evaluate(() => {
        const r = document.querySelector(".coverflow-stage").getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
      });
      await page.touchscreen.tap(centre[0], centre[1]);
      await page.waitForTimeout(600);
      const hit = await page.evaluate(({ x, y }) => {
        const el = document.elementFromPoint(x, y);
        return el ? `${el.tagName}` : "null";
      }, { x: centre[0], y: centre[1] });
      tap = hit;
    }
    console.log(
      `[${vp.name}px] innerWidth=${diag.innerWidth} scroll=${diag.scrollWidth}/${diag.clientWidth} ${overflowOk ? "no-overflow ✓" : "OVERFLOW ✗"} | rotation ${r1.trim()} -> ${r2.trim()} ${r1 !== r2 ? "moving ✓" : "STUCK ✗"} | tap=${tap} ${errors.length ? "| errors:" + errors[0] : ""}`
    );
    await page.screenshot({ path: `/tmp/qa-${vp.name}.png`, fullPage: vp.name === "390" });
    await ctx.close();
  }
  await browser.close();
}
run();
