import type { ReactNode } from "react";

export function SectionHeading({ index, eyebrow, title, body, light = false }: { index: string; eyebrow: string; title: ReactNode; body?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <div className="section-index"><span>{index}</span><i /></div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-intro">{body}</p>}
    </div>
  );
}
