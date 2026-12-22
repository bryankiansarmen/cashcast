import type { ReactNode } from "react";
import type { Route } from "../use-hash-route";
import { useTheme } from "../use-theme";
import PrivacyNotice from "./PrivacyNotice";

const TABS: { route: Route; label: string }[] = [
  { route: "forecast", label: "Forecast" },
  { route: "budget", label: "Budget" },
];

/** Three rising bars: weeks of cash coming in. Decorative; the name beside it carries the meaning. */
function BrandMark() {
  return (
    <svg className="brand-mark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="7" fill="currentColor" opacity="0.14" />
      <rect x="7" y="15" width="3.5" height="6" rx="1" fill="currentColor" />
      <rect x="12.25" y="11" width="3.5" height="10" rx="1" fill="currentColor" />
      <rect x="17.5" y="7" width="3.5" height="14" rx="1" fill="currentColor" />
    </svg>
  );
}

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AppShell({ route, children }: { route: Route; children: ReactNode }) {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <>
      <header className="shell-header">
        <div className="shell-inner">
          <span className="brand">
            <BrandMark />
            <span className="brand-name">CashCast</span>
          </span>
          <nav className="tabs" aria-label="Modules">
            {TABS.map((t) => (
              <a
                key={t.route}
                className="tab"
                href={`#/${t.route}`}
                aria-current={route === t.route ? "page" : undefined}
              >
                {t.label}
              </a>
            ))}
          </nav>
          <span className="shell-spacer" />
          <button
            type="button"
            className="btn theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${next} theme`}
            title={`Switch to ${next} theme`}
          >
            <ThemeIcon dark={next === "dark"} />
            <span className="theme-toggle-text" aria-hidden="true">
              {next === "dark" ? "Dark" : "Light"} theme
            </span>
          </button>
        </div>
      </header>
      <main className="content">
        <div className="page">
          <PrivacyNotice />
          {children}
        </div>
      </main>
      <footer className="shell-footer">
        <p>
          CashCast runs entirely in your browser. Files you import are read on this device and are
          never uploaded.
        </p>
      </footer>
    </>
  );
}
