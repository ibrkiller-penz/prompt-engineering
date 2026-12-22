import { useRef, type PointerEvent as RPE } from "react";
/** 카드 하나에 누르기와 끌기를 함께 단다. 끌어 놓은 자리는 data-drop 값으로 알린다 */
export function useTapDrag(onTap: (id: string) => void, onDrop: (id: string, to: string) => void) {
  const d = useRef<{ x: number; y: number; go: boolean; el: HTMLElement; k: number } | null>(null);
  const clear = (el: HTMLElement) => { el.style.transform = ""; el.style.zIndex = ""; el.style.pointerEvents = ""; };
  return (id: string) => ({
    onPointerDown: (e: RPE<HTMLElement>) => { const el = e.currentTarget; d.current = { x: e.clientX, y: e.clientY, go: false, el, k: el.getBoundingClientRect().width / el.offsetWidth || 1 }; el.setPointerCapture(e.pointerId); },
    onPointerMove: (e: RPE<HTMLElement>) => { const c = d.current; if (!c) return; const dx = e.clientX - c.x, dy = e.clientY - c.y; if (!c.go && Math.hypot(dx, dy) < 12) return; c.go = true; c.el.style.transform = `translate(${dx / c.k}px,${dy / c.k}px)`; c.el.style.zIndex = "50"; c.el.style.pointerEvents = "none"; },
    onPointerUp: (e: RPE<HTMLElement>) => { const c = d.current; d.current = null; if (!c) return; if (c.go) { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-drop]"); clear(c.el); if (t) onDrop(id, t.dataset.drop ?? ""); } else onTap(id); },
    onPointerCancel: () => { const c = d.current; d.current = null; if (c) clear(c.el); },
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(id); } },
  });
}
