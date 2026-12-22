import { useRef, type PointerEvent as RPE } from "react";
/** 카드 누르기와 끌기. 받는 칸에는 data-drop="이름" 을 붙인다. 짧게 누르면 onTap, 칸 위에 놓으면 onDrop */
export function useCarry(onTap: (id: string) => void, onDrop: (id: string, to: string) => void) {
  const d = useRef<{ id: string; x: number; y: number; go: boolean; el: HTMLElement; k: number } | null>(null);
  const clean = (el: HTMLElement) => { el.style.transform = ""; el.style.zIndex = ""; el.style.pointerEvents = ""; };
  return (id: string) => ({
    onPointerDown: (e: RPE<HTMLElement>) => { const el = e.currentTarget; d.current = { id, x: e.clientX, y: e.clientY, go: false, el, k: el.getBoundingClientRect().width / el.offsetWidth || 1 }; el.setPointerCapture(e.pointerId); },
    onPointerMove: (e: RPE<HTMLElement>) => { const c = d.current; if (!c) return; const dx = e.clientX - c.x, dy = e.clientY - c.y; if (!c.go && Math.hypot(dx, dy) < 12) return; c.go = true; c.el.style.transform = `translate(${dx / c.k}px,${dy / c.k}px)`; c.el.style.zIndex = "50"; c.el.style.pointerEvents = "none"; },
    onPointerUp: (e: RPE<HTMLElement>) => { const c = d.current; d.current = null; if (!c) return; const t = c.go ? document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-drop]") : null; clean(c.el); if (!c.go) onTap(id); else if (t) onDrop(id, t.dataset.drop!); },
    onPointerCancel: () => { if (d.current) clean(d.current.el); d.current = null; },
    onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
    onKeyDown: (e: { key: string; preventDefault: () => void }) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(id); } },
  });
}
