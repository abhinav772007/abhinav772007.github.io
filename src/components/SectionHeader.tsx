import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  headingId?: string;
  actions?: ReactNode;
};

export function SectionHeader({
  index,
  label,
  title,
  description,
  headingId,
  actions,
}: SectionHeaderProps) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-head-text">
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span className="eyebrow-label">{label}</span>
        </p>
        <h2 className="section-title" id={headingId}>
          {title}
        </h2>
        {description ? <p className="section-desc">{description}</p> : null}
      </div>
      {actions ? <div className="section-head-actions">{actions}</div> : null}
    </div>
  );
}
