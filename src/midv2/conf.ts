import type { Conf } from "../highv2/level";
import { LESSONS, UNITS, UNIT_WHY, LEAD, SLOGAN, PICS } from "./meta";
import { OPENINGS } from "./openings";
import { CLOSINGS } from "./closings";
import { LOOKS, TOOLS } from "./tools";

const conf: Conf = {
  id: "middle", name: "중학교", short: "중등", min: 45, slogan: SLOGAN, lead: LEAD,
  units: UNITS, lessons: LESSONS, unitWhy: UNIT_WHY, openings: OPENINGS, closings: CLOSINGS, tools: TOOLS, looks: LOOKS,
  img: "/img/mid-v2", pdf: "/pdf/mid-v2", key: "mv2:", mains: ["서윤", "도현"],
  pics: PICS.map((x) => `/img/mid-v2/${x}.webp`),
};
export default conf;
