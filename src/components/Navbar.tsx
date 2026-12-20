import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons";
import "./navbar.css";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "currently", label: "Currently" },
  { id: "blogs", label: "Blogs" },
] as const;

const SECTION_IDS: readonly string[] = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="nav-shell">
      <nav className="nav-inner" aria-label="Primary">
        <a className="brand" href="#about" aria-label={`${profile.name} — back to top`}>
          <span className="brand-mark">{profile.monogram}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <div className="nav-right">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  className={activeSection === item.id ? "nav-link is-active" : "nav-link"}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="btn btn-light btn-sm nav-cta" href={profile.resumeUrl} download>
            <DownloadIcon />
            Download PDF
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <span
        className="nav-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />

      {menuOpen ? (
        <div className="mobile-menu" id="mobile-menu">
          <ul className="mobile-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  className={activeSection === item.id ? "mobile-link is-active" : "mobile-link"}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="btn btn-light mobile-cta"
            href={profile.resumeUrl}
            download
            onClick={() => setMenuOpen(false)}
          >
            <DownloadIcon />
            Download PDF
          </a>
        </div>
      ) : null}
    </header>
  );
}
