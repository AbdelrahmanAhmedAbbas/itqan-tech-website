import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(
  new URL("../public/sa/index.html", import.meta.url),
  "utf8",
);
const sitemap = await readFile(
  new URL("../public/sitemap.xml", import.meta.url),
  "utf8",
);

test("the Saudi ad page is Arabic, right-to-left and kept out of search", () => {
  assert.match(html, /<html lang="ar" dir="rtl">/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow" \/>/);
  assert(!sitemap.includes("/sa"));
});

test("the ad page states no prices, guarantees, results or testimonials", () => {
  for (const banned of [
    "$",
    "USD",
    "SAR",
    "ريال",
    "دولار",
    "ضمان",
    "استرجاع",
    "شهادة عميل",
    "[CONFIRM",
    "[PENDING",
  ])
    assert(!html.includes(banned), `unexpected "${banned}"`);
});

test("Middlemen stays in build and Core En stays live on the ad page", () => {
  const mdos = html.slice(html.indexOf("Middlemen (MDOS)") - 600);
  assert(mdos.includes("قيد البناء"));
  assert(html.includes('status-chip is-live">يعمل الآن'));
});

test("the ad page markup references only first-party assets", () => {
  const sources = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const url of sources)
    assert(
      url.startsWith("/") || url.startsWith("#"),
      `third-party asset: ${url}`,
    );
});
