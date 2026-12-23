// v2 글 점검: LV=middle node scripts/check-v2-data.mjs  (개발 서버 5173 필요)
// 분 합계(고등 50, 중등 45, 초등 40), 수업 방법과 화면의 장 이름, 표지, 쓰지 않기로 한 말을 본다.
import { chromium } from "playwright-core"; import fs from "node:fs";
const LV = process.env.LV ?? "high", dir = { high: "highv2", middle: "midv2", elementary: "elemv2" }[LV], MIN = { high: 50, middle: 45, elementary: 40 }[LV];
const BASE = process.env.BASE ?? "http://localhost:5173";
const b = await chromium.launch({ channel: "msedge" }); const p = await b.newPage(); await p.goto(`${BASE}/prompt/high/v2`);
let bad = 0; const say = (m) => { bad++; console.log(m); };
for (let n = 1; n <= 16; n++) {
  const N = String(n).padStart(2, "0"); if (!fs.existsSync(`src/${dir}/lessons/L${N}.tsx`)) { say(`${n}차시: 화면 파일이 없다`); continue; }
  for (const [d, f] of [["sheets", `S${N}.tsx`], ["briefs", `B${N}.ts`], ["methods", `M${N}.ts`]]) if (!fs.existsSync(`src/${dir}/${d}/${f}`)) say(`${n}차시: ${d}/${f} 가 없다`);
  try {
    const r = await p.evaluate(async ([dir, N]) => { const l = (await import(`/src/${dir}/lessons/L${N}.tsx`)).default; const m = (await import(`/src/${dir}/methods/M${N}.ts`)).default; return { s: l.slides.map((x) => ({ id: x.id, min: x.min ?? 0, say: !!x.say })), m: Object.keys(m.slides ?? {}) }; }, [dir, N]);
    const sum = r.s.reduce((a, x) => a + x.min, 0); if (Math.abs(sum - MIN) > 0.01) say(`${n}차시: 합 ${sum}분 (${MIN}분이어야 한다)`);
    if (r.s[0].id !== "cover") say(`${n}차시: 첫 장이 cover 가 아니다`);
    const ids = r.s.map((x) => x.id); for (const i of ids) if (!r.m.includes(i)) say(`${n}차시: 수업 방법에 ${i} 설명이 없다`); for (const i of r.m) if (!ids.includes(i)) say(`${n}차시: 화면에 없는 장 설명 ${i}`);
    for (const x of r.s) if (!x.say) say(`${n}차시 ${x.id}: 읽어 줄 말이 없다`);
    console.log(`${n}차시 ${r.s.length}장 ${sum}분`);
  } catch (e) { say(`${n}차시: 읽지 못했다 ${String(e.message).split("\n")[0]}`); }
}
if (LV !== "high") for (const d of ["lessons", "sheets", "briefs", "methods", "widgets", "."]) for (const f of fs.readdirSync(`src/${dir}/${d}`).filter((x) => /\.tsx?$/.test(x)))
  fs.readFileSync(`src/${dir}/${d}/${f}`, "utf8").split("\n").forEach((t, i) => { const m = t.match(LV === "elementary" ? /지민|태오|서윤|도현|—|퍼센트|[\u{1F300}-\u{1FAFF}]|그녀/u : /고등학교?|지민|태오|급식 잔반|출석 앱|아침 방송|동아리 박람회|—|[\u{1F300}-\u{1FAFF}]|그녀/u); if (m && !/^\s*(\/\/|\/\*|\*)|import/.test(t)) say(`${d}/${f}:${i + 1} "${m[0]}" ${t.trim().slice(0, 90)}`); });
console.log(bad ? `문제 ${bad}건` : "문제 없음"); await b.close();
