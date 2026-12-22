/** 한 줄짜리 손든 수 세기. 폭 약 390 */
export function MiniCount({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const b = (t: string, d: number, a: string) => <button type="button" aria-label={`${label} ${a}`} onClick={() => onChange(Math.max(0, value + d))} style={{ width: 86, height: 84, fontSize: 36, fontWeight: 700, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff", flex: "none" }}>{t}</button>;
  return <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>{b("−1", -1, "하나 빼기")}<output style={{ width: 106, textAlign: "center", fontSize: 72, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{value}</output>{b("+1", 1, "하나 더하기")}{b("+5", 5, "다섯 더하기")}</div>;
}
