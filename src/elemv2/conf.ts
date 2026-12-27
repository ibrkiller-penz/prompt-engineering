import type { Conf } from "../highv2/level";
import { LESSONS, UNITS, UNIT_WHY, LEAD, SLOGAN, PICS } from "./meta";
import { OPENINGS } from "./openings";
import { CLOSINGS } from "./closings";
import { LOOKS, TOOLS } from "./tools";

const conf: Conf = {
  id: "elementary", name: "초등학교", short: "초등", min: 40, slogan: SLOGAN, lead: LEAD,
  units: UNITS, lessons: LESSONS, unitWhy: UNIT_WHY, openings: OPENINGS, closings: CLOSINGS, tools: TOOLS, looks: LOOKS,
  img: "/img/elem-v2", pdf: "/pdf/elem-v2", key: "ev2:", mains: ["하늘", "도윤"],
  pics: PICS.map((x) => `/img/elem-v2/${x}.webp`),
};
export default conf;
