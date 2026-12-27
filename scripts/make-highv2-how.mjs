// v2 '수업 방법' 자료(LV=middle, LV=elementary 로 다른 학교급): 장별 화면 캡처(public/img/high-v2/how)와 A4 PDF(public/pdf/high-v2)를 만든다.
// 빌드본을 띄운 뒤  BASE=http://localhost:5199 node scripts/make-highv2-how.mjs shots [차시,차시]   캡처와 shots.json
// 다시 빌드한 뒤    BASE=... node scripts/make-highv2-how.mjs pdf [차시,차시]     PDF
// 수업 화면이나 글을 고치면 두 가지를 다시 만든다.
import { chromium } from "playwright-core";
const LV = process.env.LV ?? "high"; // high, middle, elementary
import fs from "node:fs";
const BASE = process.env.BASE ?? "http://localhost:5173", mode = process.argv[2];
const queue = process.argv[3] ? process.argv[3].split(",").map(Number) : Array.from({ length: mode === "pdf" ? 17 : 16 }, (_, i) => (mode === "pdf" ? i : i + 1)); // PDF 의 0 은 수업 안내
const D = { high: ["high-v2", "highv2"], middle: ["mid-v2", "midv2"], elementary: ["elem-v2", "elemv2"] }[LV];
const IMG = `public/img/${D[0]}/how`, PDF = `public/pdf/${D[0]}`, MAN = `src/${D[1]}/methods/shots.json`, two = (n) => String(n).padStart(2, "0");
fs.mkdirSync(IMG, { recursive: true }); fs.mkdirSync(PDF, { recursive: true });
const b = await chromium.launch({ channel: "msedge" }); const man = JSON.parse(fs.readFileSync(MAN, "utf8")); let bad = 0;
// 줄이 하나씩 나오는 장이 있어서 글이 1.1초 동안 그대로일 때 찍는다
const still = (p) => p.evaluate(async () => { let a = "", t = performance.now(); const t0 = t; while (performance.now() - t < 1100 && performance.now() - t0 < 9000) { const e = document.querySelector(".hv-screen"), b = e.innerText + [...e.querySelectorAll("*")].filter((x) => getComputedStyle(x).opacity < 1 || getComputedStyle(x).visibility === "hidden").length; if (b !== a) { a = b; t = performance.now(); } await new Promise((r) => setTimeout(r, 80)); } });
async function shots() {
  const c = await b.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 0.5, reducedMotion: "reduce" }); const p = await c.newPage(); p.setDefaultTimeout(60000);
  for (let n; (n = queue.shift()); ) {
    for (const f of fs.readdirSync(IMG)) if (f.startsWith(two(n) + "-")) fs.unlinkSync(`${IMG}/${f}`);
    const out = {}; let total = 1;
    for (let s = 1; s <= total; s++) {
      await p.goto(`${BASE}/prompt/${LV}/v2/${n}?s=${s}`); await p.waitForSelector(".hv-stage"); await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => [...document.images].every((i) => i.complete)); await p.waitForTimeout(150);
      total = await p.evaluate(() => Number(document.querySelector(".hv-where b").textContent.split("/")[1]));
      const id = await p.getAttribute(".hv-stage", "data-slide"), steps = Number(await p.getAttribute(".hv-stage", "data-steps")), pics = [];
      const snap = async (tail) => { const f = `${two(n)}-${two(s)}${tail}`; await still(p); await p.screenshot({ path: `${IMG}/${f}.jpg`, type: "jpeg", quality: 80, clip: { x: 0, y: 0, width: 1920, height: 1006 } }); pics.push(f); };
      if (id === "cover") await snap("a");
      const last = (await p.getAttribute(".hv-stage", "data-tail")) ? steps - 1 : steps; // 덧붙인 마지막 단계(닫는 물음, 도구 이름)는 본 화면에서 뺀다
      for (let k = 0; k < last; k++) { await p.keyboard.press("PageDown"); await p.waitForTimeout(60); }
      // 앞 장에서 적은 것이 없어 비는 장은 준비된 글로 채워서 찍는다
      await p.evaluate(() => [...document.querySelectorAll(".hv-screen .hv-btn")].find((e) => /^준비된 .+ 쓰기$/.test(e.textContent.trim()))?.click());
      await snap("");
      if (id !== "cover") { const k = await p.evaluate(() => { const q = [...document.querySelectorAll('.hv-screen .hv-flap[aria-expanded="false"]:not(.locked), .hv-screen .hv-hint .hv-btn, .hv-screen .hv-why .hv-btn, .hv-screen .hv-vote-f .hv-btn')]; q.forEach((e) => e.click()); return q.length; }); if (k) { // 해설을 열어야 열리는 덮개가 있어서 한 번 더 누른다
        await p.waitForTimeout(120); await p.evaluate(() => document.querySelectorAll('.hv-screen .hv-flap[aria-expanded="false"]:not(.locked)').forEach((e) => e.click())); await p.evaluate(() => [...document.querySelectorAll(".hv-screen button")].find((e) => /하나 더 열기$/.test(e.textContent.trim()))?.click()); await snap("b"); } }
      if (id === "exit" && last < steps) { // 닫는 물음은 따로 한 장 더 찍는다
        await p.keyboard.press("PageDown"); await snap("c"); }
      out[id] = pics;
    }
    man[n] = out;
  }
  await c.close();
}
async function pdf() {
  const p = await b.newPage({ viewport: { width: 1000, height: 1400 } }); p.setDefaultTimeout(60000);
  for (let n; (n = queue.shift()) !== undefined; ) {
    await p.goto(`${BASE}/prompt/${LV}/v2/${n ? `${n}/how` : "guide"}`); await p.waitForSelector(n ? ".hw h1" : ".hg-grid ul"); await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => [...document.images].every((i) => i.complete));
    const no = await p.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).length + document.querySelectorAll(".hw-slides article:not(:has(dl))").length + document.querySelectorAll(".hw-slides article:not(:has(img))").length); if (no) { bad++; console.log(`${n}차시: 그림이나 설명이 빠진 곳 ${no}`); }
    await p.pdf({ path: `${PDF}/${n ? two(n) : "guide"}.pdf`, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: "<i></i>", footerTemplate: `<p style="width:100%;text-align:center;font:9px sans-serif;color:#555">${n ? `${n}차시 수업 방법` : "수업 안내"}, <span class="pageNumber"></span> / <span class="totalPages"></span></p>` });
  }
  await p.close();
}
await Promise.all(Array.from({ length: Math.min(6, queue.length) }, mode === "pdf" ? pdf : shots)); await b.close();
if (mode !== "pdf") fs.writeFileSync(MAN, JSON.stringify(man, null, 1) + "\n");
console.log(bad ? `문제 ${bad}건` : "다 만들었다");
