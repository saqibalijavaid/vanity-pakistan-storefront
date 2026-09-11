/**
 * Visual + interaction smoke test.
 *
 * Screenshots every page at desktop and mobile, then drives the PDP the way a
 * customer would. Catches the things a type-check cannot: horizontal overflow,
 * hydration mismatches, and variant state that doesn't reach the gallery.
 *
 *   npm run dev          # in one terminal
 *   npm run check        # in another
 *
 * Screenshots land in .screenshots/ (git-ignored).
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = ".screenshots";
mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["home", "/"],
  ["pdp", "/products/cotton-lin"],
];

const VIEWPORTS = [
  ["desktop", 1440, 900],
  ["tablet", 834, 1112],
  ["mobile", 390, 844],
];

let failures = 0;
const fail = (msg) => {
  console.error("  ✗ " + msg);
  failures++;
};
const pass = (msg) => console.log("  ✓ " + msg);

const browser = await chromium.launch({ channel: "chrome" });

/* ---------- screenshots + page health ---------- */
for (const [pageName, path] of PAGES) {
  for (const [vpName, width, height] of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 2,
    });

    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 60000 });

    // Trigger every scroll reveal so the screenshot isn't full of blank rows.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1200);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `${OUT}/${pageName}-${vpName}.png`,
      fullPage: true,
    });

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );

    const label = `${pageName} @ ${vpName}`;
    if (overflow > 0) fail(`${label}: ${overflow}px horizontal overflow`);
    else pass(`${label}: no overflow`);

    if (errors.length) fail(`${label}: ${errors.length} console error(s) — ${errors[0].slice(0, 90)}`);

    await page.close();
  }
}

/* ---------- rail alignment ---------- */
// Every full-bleed product rail must open with its first card flush to the
// section heading. This regressed once already: `scroll-snap-align: start`
// snaps to the scrollport edge and ignores padding, so the browser silently
// scrolls the rail by the gutter on load unless `scroll-padding-inline`
// matches. Checked at several widths because the gutter is breakpointed.
console.log("\nRail alignment");
for (const width of [1850, 1440, 1024, 768, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  const rows = await page.evaluate(() =>
    [...document.querySelectorAll(".rail")]
      .map((rail) => {
        const section = rail.closest("section");
        const heading = section?.querySelector("h2");
        if (!heading || !rail.firstElementChild) return null;
        return {
          heading: Math.round(heading.getBoundingClientRect().left),
          card: Math.round(rail.firstElementChild.getBoundingClientRect().left),
        };
      })
      .filter(Boolean),
  );

  const off = rows.filter((r) => Math.abs(r.heading - r.card) > 1);
  if (off.length) {
    fail(`rails @ ${width}: ${off.length}/${rows.length} misaligned (e.g. heading ${off[0].heading} vs card ${off[0].card})`);
  } else {
    pass(`rails @ ${width}: all ${rows.length} flush with heading`);
  }

  await page.close();
}

/* ---------- PDP interaction ---------- */
console.log("\nPDP interaction");
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(BASE + "/products/cotton-lin", { waitUntil: "networkidle" });

const mainImage = page.locator(".cursor-zoom-in img");
const currentFile = async () => {
  const src = (await mainImage.getAttribute("src")) ?? "";
  return decodeURIComponent(src).match(/products\/([^?]+)/)?.[1] ?? src;
};

// Colour swatches must move the gallery to that colourway.
const seen = new Set();
for (const color of ["Skin", "Black", "White"]) {
  await page.getByRole("button", { name: color, exact: true }).click();
  await page.waitForTimeout(600);
  seen.add(await currentFile());
}
if (seen.size === 3) pass("colour swatches swap the gallery image");
else fail(`colour swatches produced ${seen.size} distinct images, expected 3`);

// Sold-out combinations must disable, not hide.
await page.getByRole("button", { name: "42", exact: true }).click();
await page.waitForTimeout(300);
const ddAt42 = await page.getByRole("button", { name: "DD", exact: true }).isDisabled();
await page.getByRole("button", { name: "34", exact: true }).click();
await page.waitForTimeout(300);
const ddAt34 = await page.getByRole("button", { name: "DD", exact: true }).isDisabled();
if (ddAt42 && !ddAt34) pass("sold-out cups disable per band size");
else fail(`stock gating wrong — DD disabled at 42: ${ddAt42}, at 34: ${ddAt34}`);

// Add to bag confirms.
const addButton = page.locator("[data-buybox-anchor] button").last();
await addButton.click();
await page.waitForTimeout(400);
if ((await addButton.innerText()).toLowerCase().includes("added")) pass("add to bag confirms");
else fail("add to bag gave no confirmation");

// Sticky bar hides at the top, shows once the buy box scrolls away.
const bar = page.locator("div.fixed.inset-x-0.bottom-0").first();
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
const top = (await bar.boundingBox())?.y ?? 0;
await page.evaluate(() => window.scrollBy(0, 1600));
await page.waitForTimeout(700);
const scrolled = (await bar.boundingBox())?.y ?? 0;
if (top >= 900 && scrolled < 900) pass("sticky bar appears only after the buy box scrolls away");
else fail(`sticky bar misbehaving — y at top ${top}, y scrolled ${scrolled}`);

// Size guide.
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
await page.getByRole("button", { name: /size guide/i }).click();
await page.waitForTimeout(600);
const dialog = page.getByRole("dialog");
const rows = await dialog.locator("tbody tr").count();
if ((await dialog.isVisible()) && rows === 6) pass(`size guide opens with ${rows} band rows`);
else fail("size guide did not open correctly");
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
if (await dialog.isVisible()) fail("size guide did not close on Escape");
else pass("size guide closes on Escape");

await browser.close();

console.log(
  failures === 0
    ? `\nAll checks passed. Screenshots in ${OUT}/`
    : `\n${failures} check(s) failed.`,
);
process.exit(failures === 0 ? 0 : 1);
