// 고등 v2 점검: node scripts/check-highv2.mjs [차시,차시] [--shots 폴더]  (개발 서버가 5173에서 돌고 있어야 한다)
// 장마다 단계를 하나씩 넘기며 무대 밖으로 넘친 글, 28px 보다 작은 글자, 작은 단추, 콘솔 오류를 찾는다. 활동지는 A4 한 쪽에 드는지 본다.
import { chromium } from "playwright-core";
const LV = process.env.LV ?? "high"; // high, middle, elementary
import fs from "node:fs";
const BASE = process.env.BASE ?? "http://localhost:5173";
const arg = process.argv[2]?.startsWith("--") ? undefined : process.argv[2];
const L = arg ? arg.split(",").map(Number) : Array.from({ length: 16 }, (_, i) => i + 1);
const si = process.argv.indexOf("--shots"); const shots = si > 0 ? process.argv[si + 1] : null;
if (shots) fs.mkdirSync(shots, { recursive: true });
const b = await chromium.launch({ channel: "msedge" });
// 쪽 네 개로 나누어 동시에 본다
let bad = 0; const lines = []; const queue = [...L];
async function worker() {
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.setDefaultTimeout(90000);
let where = "";
const say = (m) => { bad++; lines.push(`${where}: ${m}`); };
p.on("pageerror", (e) => say("오류 " + e.message)); p.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) say("콘솔 " + m.text().slice(0, 200)); });
const look = () => p.evaluate(() => {
  const out = []; const scr = document.querySelector(".hv-screen"); if (!scr) return ["화면이 없다"];
  const R = scr.getBoundingClientRect(); const seen = new Set();
  const add = (t) => { if (!seen.has(t)) { seen.add(t); out.push(t); } };
  for (const e of scr.querySelectorAll("*")) {
    const cs = getComputedStyle(e); if (cs.visibility === "hidden" || cs.display === "none") continue;
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); const t = (e.textContent ?? "").trim().slice(0, 24);
    if ((own || /^(BUTTON|IMG|TEXTAREA|INPUT|TABLE|CANVAS)$/.test(e.tagName)) && (r.bottom > R.bottom + 1 || r.right > R.right + 1 || r.left < R.left - 1 || r.top < R.top - 1)) add(`넘침 [${e.tagName} ${t}] 아래 ${Math.round(r.bottom - R.bottom)} 오른쪽 ${Math.round(r.right - R.right)}`);
    if (own && !e.closest("svg") && parseFloat(cs.fontSize) < 28) add(`작은 글자 ${cs.fontSize} [${t}]`);
    if (e.tagName === "BUTTON" && r.height < 50) add(`낮은 단추 ${Math.round(r.height)} [${t}]`);
    if ((own || e.tagName === "BUTTON") && e.scrollWidth > e.clientWidth + 2 && cs.display !== "inline") add(`글이 칸보다 넓다 [${t}]`);
  }
  // 형제끼리 겹침(글이 든 덩어리만)
  const boxes = [...scr.querySelectorAll(".hv-body > *, .hv-head > *")].filter((e) => getComputedStyle(e).position !== "absolute");
  const body = scr.querySelector(".hv-body"); if (body && body.scrollHeight > body.clientHeight + 2) add(`본문이 자리보다 높다 ${body.scrollHeight - body.clientHeight}`);
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i].getBoundingClientRect(), c = boxes[j].getBoundingClientRect(); if (a.width && c.width && a.bottom > c.top + 3 && c.bottom > a.top + 3 && a.right > c.left + 3 && c.right > a.left + 3) add(`겹침 [${boxes[i].textContent.slice(0, 14)}] [${boxes[j].textContent.slice(0, 14)}]`); }
  return out;
});
for (let n; (n = queue.shift()); ) {
  where = `${n}차시`; await p.goto(`${BASE}/prompt/${LV}/v2/${n}`); 
  try { await p.waitForSelector(".hv-stage", { timeout: 15000 }); } catch { say("열리지 않는다"); continue; }
  const total = await p.evaluate(() => Number(document.querySelector(".hv-where b").textContent.split("/")[1])); 
  for (let s = 1; s <= total; s++) {
    await p.goto(`${BASE}/prompt/${LV}/v2/${n}?s=${s}`); await p.waitForSelector(".hv-stage"); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(120);
    const steps = Number(await p.getAttribute(".hv-stage", "data-steps")); const id = await p.getAttribute(".hv-stage", "data-slide");
    for (let k = 0; k <= steps; k++) { where = `${n}차시 ${s}장 ${id} 단계${k}`; for (const m of await look()) say(m); if (k < steps) { await p.keyboard.press("PageDown"); await p.waitForTimeout(60); } }
    await p.waitForTimeout(150); if (shots) await p.screenshot({ path: `${shots}/${String(n).padStart(2, "0")}-${String(s).padStart(2, "0")}.png` });
    // 덮개와 도움말, 해설을 모두 연 상태도 본다
    const c = await p.evaluate(async () => { let k = 0; for (const e of document.querySelectorAll('.hv-screen .hv-flap[aria-expanded="false"]:not(.locked)')) { e.click(); k++; } for (const e of document.querySelectorAll(".hv-screen .hv-hint .hv-btn, .hv-screen .hv-why .hv-btn, .hv-screen .hv-vote-f .hv-btn")) { e.click(); k++; } return k; });
    if (c) { await p.waitForTimeout(260); where = `${n}차시 ${s}장 ${id} 모두 연 뒤`; for (const m of await look()) say(m); if (shots) await p.screenshot({ path: `${shots}/${String(n).padStart(2, "0")}-${String(s).padStart(2, "0")}-open.png` }); }
  }
  where = `${n}차시 활동지`; await p.goto(`${BASE}/prompt/${LV}/v2/${n}/sheet`); try { await p.waitForSelector(".hs", { timeout: 15000 }); } catch { say("활동지가 없다"); continue; }
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  for (const m of await p.evaluate(() => [...document.querySelectorAll(".hs")].flatMap((e, i) => { const o = []; if (e.scrollHeight > e.clientHeight + 1) o.push(`${i + 1}쪽이 ${Math.round((e.scrollHeight - e.clientHeight) / 3.78)}mm 넘친다`); const last = e.lastElementChild?.getBoundingClientRect(), r = e.getBoundingClientRect(); const free = Math.round((r.bottom - last.bottom) / 3.78); if (free > 60) o.push(`${i + 1}쪽 아래가 ${free}mm 빈다`); return o; }))) say(m);
  if (shots) await p.screenshot({ path: `${shots}/${String(n).padStart(2, "0")}-sheet.png`, fullPage: true });
}
  await p.close();
}
await Promise.all(Array.from({ length: Math.min(4, L.length) }, worker));
lines.sort((x, y) => parseInt(x) - parseInt(y)).forEach((x) => console.log(x));
console.log(bad ? `문제 ${bad}건` : "문제 없음"); await b.close();
