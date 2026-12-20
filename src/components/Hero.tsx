import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { profile } from "../data/profile";
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, XIcon } from "./Icons";
import "./hero.css";

const SOCIAL_LINKS = [
  { label: "GitHub", href: profile.socials.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedInIcon },
  { label: "X", href: profile.socials.x, Icon: XIcon },
];

const SPARK_PATH =
  "M12 1.5c.65 5.85 4.65 9.85 10.5 10.5-5.85.65-9.85 4.65-10.5 10.5C11.35 16.65 7.35 12.65 1.5 12 7.35 11.35 11.35 7.35 12 1.5Z";

export function Hero() {
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function showToast(message: string, wasCopied: boolean) {
    setToast(message);
    setCopied(wasCopied);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setToast(null);
      setCopied(false);
    }, 2600);
  }

  async function handleCopyEmail() {
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const field = document.createElement("textarea");
      field.value = profile.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(field);
    }

    if (success) {
      showToast("Email copied to clipboard", true);
    } else {
      showToast(`Copy failed — ${profile.email}`, false);
    }
  }

  return (
    <section id="about" className="section hero" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="status-pill" data-reveal>
            <span className="dot dot-green" aria-hidden="true" />
            <span className="status-sep" aria-hidden="true">
              
            </span>
            <span>{profile.availability}</span>
          </div>

          <h1
            id="hero-title"
            className="hero-title"
            data-reveal
            style={{ "--reveal-delay": "70ms" } as CSSProperties}
          >
            Hi, I&apos;m {profile.name} <span className="hero-role">.</span>
          </h1>

          <p
            className="hero-bio"
            data-reveal
            style={{ "--reveal-delay": "140ms" } as CSSProperties}
          >
            {profile.bio}
          </p>

          <div
            className="hero-actions"
            data-reveal
            style={{ "--reveal-delay": "210ms" } as CSSProperties}
          >
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                className="icon-btn"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                title={label}
              >
                <Icon />
              </a>
            ))}

            <span className="action-divider" aria-hidden="true" />

            <button
              type="button"
              className={copied ? "copy-btn is-copied" : "copy-btn"}
              onClick={handleCopyEmail}
              aria-label={
                copied ? "Email address copied to clipboard" : `Copy email address ${profile.email}`
              }
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? "Copied!" : "Copy email"}</span>
            </button>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-hidden="true"
          data-reveal
          style={{ "--reveal-delay": "260ms" } as CSSProperties}
        >
          <div className="orbit">
            <span className="orbit-halo" />
            <span className="orbit-ring orbit-ring-a" />
            <span className="orbit-ring orbit-ring-b" />
            <span className="orbit-ring orbit-ring-c" />

            <span className="orbit-track orbit-track-a">
              <span className="orbit-sat" />
            </span>
            <span className="orbit-track orbit-track-b">
              <span className="orbit-sat orbit-sat-violet" />
            </span>

            <span className="orbit-core">
              <span className="orbit-core-inner">{profile.monogram}</span>
            </span>

            <svg className="orbit-spark orbit-spark-a" viewBox="0 0 24 24">
              <path d={SPARK_PATH} fill="currentColor" />
            </svg>
            <svg className="orbit-spark orbit-spark-b" viewBox="0 0 24 24">
              <path d={SPARK_PATH} fill="currentColor" />
            </svg>
            <svg className="orbit-spark orbit-spark-c" viewBox="0 0 24 24">
              <path d={SPARK_PATH} fill="currentColor" />
            </svg>
            <svg className="orbit-spark orbit-spark-d" viewBox="0 0 24 24">
              <path d={SPARK_PATH} fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      <div className={toast ? "toast is-visible" : "toast"} role="status" aria-live="polite">
        {toast ? (
          <>
            <span className="toast-icon" aria-hidden="true">
              {copied ? <CheckIcon /> : null}
            </span>
            <span>{toast}</span>
          </>
        ) : null}
      </div>
    </section>
  );
}
