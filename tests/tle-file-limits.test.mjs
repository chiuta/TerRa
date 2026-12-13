// TerRa — încărcarea unui fișier TLE propriu: refuz peste 5 MB, format invalid, mesaje traduse, același fișier poate fi ales din nou.
// Rulare: PW_ROOT=<dir cu playwright> node tests/tle-file-limits.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const ISS = "ISS (ZARYA)\n1 25544U 98067A   26300.50000000  .00005693  00000+0  10963-3 0  9990\n2 25544  51.6320 243.2491 0004267 243.5322 116.5229 15.49468267573535\n";
for (const [loc, big, bad] of [["en-US", /too large/, /invalid TLE format/], ["de-DE", /zu groß/, /ungültiges TLE-Format/], ["ro-RO", /prea mare/, /format TLE invalid/]]) {
  const {browser, page, st} = await launch({locale: loc});
  await page.waitForTimeout(1500);
  const status = () => page.evaluate(() => document.getElementById("src-status").textContent);
  const put = async (name, buf) => { await page.setInputFiles("#tle-file", {name, mimeType: "text/plain", buffer: buf}); await page.waitForTimeout(700); return status(); };
  let s = await put("big.tle", Buffer.alloc(6 * 1024 * 1024, 32));
  check(loc + ": fișier > 5 MB respins", big.test(s), s);
  s = await put("bad.tle", Buffer.from("nu este TLE"));
  check(loc + ": format invalid semnalat", bad.test(s), s);
  s = await put("bad.tle", Buffer.from("tot nu este TLE"));
  check(loc + ": același nume poate fi ales din nou", bad.test(s), s);
  s = await put("iss.tle", Buffer.from(ISS));
  check(loc + ": TLE valid încărcat", /1/.test(s) && !/✕/.test(s), s);
  check(loc + ": fără erori JS", st.errs.length === 0, st.errs);
  await browser.close();
}
summary();
