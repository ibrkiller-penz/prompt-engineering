// 중등 v2 그림을 SVG로 그려 1200x800 PNG로 뽑는다.
// node scripts/art-midv2/draw.mjs <png를 둘 폴더> [id ...]
import { chromium } from "playwright-core";
import fs from "node:fs";
import * as K from "./kit.mjs";
import { S } from "./scenes.mjs";
const [out, ...ids] = process.argv.slice(2);
if (ids[0] === "sheet") { // 인물과 손 기준표
  const { person, HANDS, G, R } = K;
  S.sheet = () => R(0, 0, 1200, 800, "#fdf1dc", 0, 0) + ["seoyun", "dohyun", "pony", "glass", "long", "short", "crop"].map((who, i) => person({ x: 95 + i * 168, y: 205, s: .82, who, t: [0, 0, .9, -.9, .5, -.5, 1][i], mouth: ["big", "smile", "talk", "smile", "o", "wavy", "sad"][i], lower: ["seoyun", "pony", "long"].includes(who) ? "skirt" : "pants", arms: [{ to: [40 + i * 168, 360] }, { to: [150 + i * 168, 360] }] }).all()).join("") + Object.keys(HANDS).map((k, i) => G(`translate(${70 + i * 165} 750) scale(1.5)`, HANDS[k]())).join("");
}
const b = await chromium.launch({ channel: "msedge" }), p = await b.newPage({ viewport: { width: 1200, height: 800 } });
fs.mkdirSync(out, { recursive: true });
for (const [id, f] of Object.entries(S)) {
  if (ids.length && !ids.includes(id)) continue; console.log(id);
  await p.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${f()}</svg>`);
  await p.screenshot({ path: `${out}/${id}.png` });
}
await b.close();
