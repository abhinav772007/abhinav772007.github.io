import { profile } from "../data/profile";
import "./footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />
      <span className="footer-watermark" aria-hidden="true">
        {profile.monogram}
      </span>
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            {profile.monogram}
          </span>
          <p className="footer-meta mono">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>

        <a className="footer-top mono" href="#about">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
