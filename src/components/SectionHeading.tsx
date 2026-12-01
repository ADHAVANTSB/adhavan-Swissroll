import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  id: string;
  aside?: ReactNode;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  id,
  aside,
}: SectionHeadingProps) {
  return (
    <header className="section-head">
      <p className="eyebrow reveal">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <div className="section-title-row">
        <h1 id={id} className="section-title reveal">
          <span className="accent-letter">{title.charAt(0)}</span>
          {title.slice(1)}
        </h1>
        {aside ? <div className="section-aside reveal">{aside}</div> : null}
      </div>
    </header>
  );
}
