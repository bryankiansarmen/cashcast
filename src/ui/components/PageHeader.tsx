import type { ReactNode } from "react";

export interface PageSection {
  id: string;
  label: string;
}

/**
 * Page title, one line on what the page is for, and an "On this page" bar. The bar uses buttons, not
 * #anchors, because the URL hash already carries the route.
 */
export default function PageHeader({
  title,
  lede,
  sections = [],
}: {
  title: string;
  lede: ReactNode;
  sections?: readonly PageSection[];
}) {
  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    el.focus({ preventScroll: true });
  };
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        <p className="page-lede">{lede}</p>
      </div>
      {sections.length > 1 && (
        <nav className="jump" aria-label="On this page">
          <span className="jump-label" aria-hidden="true">
            Jump to
          </span>
          {sections.map((s) => (
            <button key={s.id} type="button" className="jump-btn" onClick={() => jump(s.id)}>
              {s.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
