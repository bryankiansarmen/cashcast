import type { ReactNode } from "react";

/**
 * Surface container. An id makes it a jump target: it can take focus (tabIndex -1) so the page's
 * "On this page" bar moves keyboard focus along with the scroll.
 */
export default function Card({
  title,
  description,
  actions,
  id,
  children,
}: {
  title?: string;
  description?: ReactNode;
  actions?: ReactNode;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section className="card" id={id} tabIndex={id ? -1 : undefined}>
      {(title || actions) && (
        <div className="card-head">
          <div>
            {title && <h2 className="card-title">{title}</h2>}
            {description && <p className="card-description">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}
