// TerRa — mod roșu: buton + tasta R + persistență + etichete în 8 limbi. Rulare: node tests/red-mode.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch();
await page.waitForTimeout(1500);
const cls = () => page.evaluate(() => document.documentElement.classList.contains("terra-red"));
check("pornește fără mod roșu", (await cls()) === false);
await page.click("#red-btn");
check("click activează", (await cls()) === true && (await page.getAttribute("#red-btn", "aria-pressed")) === "true");
const f = await page.evaluate(() => getComputedStyle(document.documentElement).filter);
check("filtrul SVG se aplică", /url/.test(f), f);
await page.reload(); await page.waitForTimeout(1500);
check("persistă după reîncărcare", (await cls()) === true);
await page.keyboard.press("r");
check("tasta R dezactivează", (await cls()) === false);
await page.keyboard.press("R");
check("tasta R activează", (await cls()) === true);
for (const l of ["en","fr","it","es","pt","de","hu","ro"]) {
  await page.selectOption("#lang-sel", l); await page.waitForTimeout(300);
  const t = await page.evaluate(() => document.getElementById("red-btn").textContent);
  check(`etichetă ${l}`, t.length > 3 && t.startsWith("🔴"), t);
}
const tx = await page.evaluate(() => document.getElementById("red-btn").textContent);
check("RO: Mod roșu", /Mod roșu/.test(tx), tx);
await browser.close();
summary();
