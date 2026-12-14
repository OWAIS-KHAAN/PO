import type { CSSProperties } from "react";

export function MiniChart({ kind }: { kind: string }) {
  if (kind === "sql") return <div className="chart-sql"><span>SELECT</span><span> insights</span><br /><span>FROM</span><span> raw_data</span><br /><span>WHERE</span><span> signal = 1</span></div>;
  if (kind === "rings") return <div className="chart-rings"><i /><i /><i /></div>;
  if (kind === "dots") return <div className="chart-dots">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ "--dot": `${(i * 17) % 78 + 15}%` } as CSSProperties} />)}</div>;
  if (kind === "wave") return <div className="chart-wave"><svg viewBox="0 0 240 100" role="img" aria-label="Decorative rising data trend"><path d="M0 80 C25 75 30 28 54 45 S88 84 106 58 S131 25 150 41 S171 80 191 44 S218 31 240 12" /><path d="M0 92 C26 84 41 64 65 73 S103 80 123 62 S157 63 179 47 S207 56 240 38" /></svg></div>;
  const heights = kind === "line" ? [30, 42, 38, 54, 49, 72, 62, 88, 78, 100] : [48, 70, 44, 64, 91, 58, 78, 52, 100, 74];
  return <div className={`chart-bars ${kind === "line" ? "chart-bars-line" : ""}`}>{heights.map((height, i) => <i key={i} style={{ "--bar": `${height}%` } as CSSProperties} />)}</div>;
}
