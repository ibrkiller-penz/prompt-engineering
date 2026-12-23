import { lv } from "./level";
import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

// 화면 상태 저장소. 두 가지다.
//  useBoard : 수업하는 동안만 남는다(새로 고치면 사라짐). 장을 넘겼다 돌아와도 그대로다.
//  useSaved : 이 컴퓨터에 반별로 남는다. 다른 차시에서 다시 쓰는 값(1차시 투표, 모둠 주제 등)에만 쓴다.
const mem = new Map<string, unknown>();
let version = 0;
const subs = new Set<() => void>();
// 타이머와 투표는 장을 넘겨도 이어지지만, 마지막으로 만진 장에서 [이 장 다시]를 누르면 함께 지운다
const owner = new Map<string, string>();
const bump = () => { version++; subs.forEach((f) => f()); };
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const snap = () => version;

// 학교급마다 반 이름과 기록을 따로 둔다
const P = () => lv().key;
function ls(key: string): string | null { try { return localStorage.getItem(key); } catch { return null; } }
function lsSet(key: string, v: string) { try { localStorage.setItem(key, v); } catch { /* 저장이 막힌 브라우저에서도 수업은 된다 */ } }

const kl = new Map<string, string>();
export const getClass = () => { const p = P(); if (!kl.has(p)) kl.set(p, ls(p + "class") ?? "1반"); return kl.get(p)!; };
export function setClass(c: string) { if (c === getClass()) return; kl.set(P(), c); lsSet(P() + "class", c); mem.clear(); bump(); }
export function useClass() { useSyncExternalStore(sub, snap); return getClass(); }
export function getClasses(): string[] { try { const a = JSON.parse(ls(P() + "classes") ?? ""); return Array.isArray(a) && a.length ? a.map(String) : ["1반"]; } catch { return ["1반"]; } }
export function setClasses(a: string[]) { lsSet(P() + "classes", JSON.stringify(a)); bump(); }

export const SlideCtx = createContext<{ lesson: number; slide: string; step: number }>({ lesson: 0, slide: "", step: 0 });

type Set<T> = (v: T | ((p: T) => T)) => void;
export function useBoard<T>(key: string, init: T, shared = false): [T, Set<T>] {
  const { lesson, slide } = useContext(SlideCtx);
  useSyncExternalStore(sub, snap);
  // shared=true 면 같은 차시의 다른 장에서도 같은 값을 쓴다
  const k = `${P()}b:${lesson}:${shared ? "*" : slide}:${key}`;
  const val = (mem.has(k) ? mem.get(k) : init) as T;
  const set = useCallback<Set<T>>((v) => {
    const cur = (mem.has(k) ? mem.get(k) : init) as T;
    mem.set(k, typeof v === "function" ? (v as (p: T) => T)(cur) : v);
    if (shared && /^(timer|vote):/.test(key)) owner.set(k, `${lesson}:${slide}`);
    bump();
    // eslint-disable-next-line
  }, [k, slide]);
  return [val, set];
}
export function useSaved<T>(key: string, init: T): [T, Set<T>] {
  useSyncExternalStore(sub, snap);
  const k = `${P()}${getClass()}:${key}`;
  const read = (): T => {
    if (mem.has(k)) return mem.get(k) as T;
    const raw = ls(k);
    if (raw === null) return init;
    try { const v = JSON.parse(raw) as T; mem.set(k, v); return v; } catch { return init; }
  };
  const val = read();
  const set: Set<T> = (v) => {
    const next = typeof v === "function" ? (v as (p: T) => T)(read()) : v;
    mem.set(k, next); lsSet(k, JSON.stringify(next)); bump();
  };
  return [val, set];
}
/** 지금 장의 useBoard 값을 모두 지운다 */
export function resetSlide(lesson: number, slide: string) {
  for (const k of [...mem.keys()]) if (k.startsWith(`${P()}b:${lesson}:${slide}:`) || owner.get(k) === `${lesson}:${slide}`) mem.delete(k);
  bump();
}
/** 지금 반의 저장값을 모두 지운다 */
export function clearClass() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(`${P()}${getClass()}:`)) localStorage.removeItem(k); } catch { /* 없음 */ }
  mem.clear(); bump();
}
export const useStep = () => useContext(SlideCtx).step;
export function getMem<T>(k: string, d: T): T { return (mem.has(k) ? mem.get(k) : d) as T; }
export function setMem(k: string, v: unknown) { mem.set(k, v); bump(); }
export function useVersion() { return useSyncExternalStore(sub, snap); }
