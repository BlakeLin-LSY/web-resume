import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { repoRoot } from "./lib/resume-source.mjs";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE);
const browser = await chromium.launch();
try {
  for (const portable of [true, false]) {
    for (const [width, lang] of [[390, "zh-TW"], [1440, "en"]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      const entry = portable
        ? pathToFileURL(resolve(repoRoot, "app/public/resume-overview.html")).href
        : "https://preview.invalid/web-resume/";
      await page.route(/^https?:/, async route => {
        const url = new URL(route.request().url());
        if (url.origin !== "https://preview.invalid" || !url.pathname.startsWith("/web-resume/")) {
          return route.abort();
        }
        const file = url.pathname.slice("/web-resume/".length) || "index.html";
        await route.fulfill({ path: resolve(repoRoot, "app/out", file) });
      });
      await page.goto(entry);
      await page.locator(`[data-resume-language="${lang}"]`).click();
      await page.locator('.resume-impact-rail:visible a[href="#agent-fieldwork"]').click();
      const section = page.locator(".agent-fieldwork:visible");
      assert.ok(await section.isVisible(), "hero card 3 must lead to the agent section");
      assert.equal(await section.locator(".agent-lesson").count(), 3);
      await section.locator(".agent-try > summary").click();
      await section.locator(".field-sample").nth(1).locator("summary").click();
      assert.deepEqual(await section.locator(".field-sample dd:visible").allTextContents(),
        lang === "en" ? ["Found", "None", "Found", "Found"] : ["有結果", "無結果", "有結果", "有結果"]);
      assert.deepEqual(await section.locator(".agent-months time").allTextContents(),
        lang === "en" ? ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : ["4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]);
      assert.ok(await section.evaluate(element => element.scrollWidth <= element.clientWidth), "section must not overflow");
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`${portable ? "Portable" : "Next export"} ${lang} ${width}px: hero link, three lessons, examples and month strip passed`);
    }
  }
} finally {
  await browser.close();
}
