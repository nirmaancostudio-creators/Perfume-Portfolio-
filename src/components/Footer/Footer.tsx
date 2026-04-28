import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import s from "./Footer.module.css";

const NAV_MAISON = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Collection" },
  { to: "/stories", label: "Stories" },
  { to: "/ritual", label: "Ritual" },
];

const NAV_INFO = [
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "Twitter / X", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    // eslint-disable-next-line no-console
    console.info("[Velour Newsletter]", email);
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className={s.footer}>
      <div className={s.atmosphere} aria-hidden="true" />
      <div className={s.horizon} aria-hidden="true" />

      {/* ── Top: giant wordmark + newsletter ──────────────── */}
      <div className={s.top}>
        <span className={s.wordmark} aria-hidden="true">
          VELOUR
        </span>

        <div className={s.newsletter}>
          <p className={s.newsletterLabel}>
            Join the correspondence.
          </p>
          {subscribed ? (
            <p className={s.newsletterLabel} style={{ fontSize: 14 }}>
              Thank you — you'll hear from us soon.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className={s.newsletterField}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className={s.newsletterInput}
                required
                aria-label="Email for newsletter"
              />
              <button type="submit" className={s.newsletterSubmit}>
                Subscribe →
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ── Middle: nav columns + social ──────────────────── */}
      <div className={s.middle}>
        <nav className={s.navCol} aria-label="Maison navigation">
          <span className={s.navColTitle}>Maison</span>
          {NAV_MAISON.map((item) => (
            <Link key={item.to} to={item.to} className={s.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={s.navCol}>
          <span className={s.navColTitle}>Information</span>
          {NAV_INFO.map((item) => (
            <Link key={item.to} to={item.to} className={s.navLink}>
              {item.label}
            </Link>
          ))}
          <span className={s.navLink}>Shipping & Returns</span>
          <span className={s.navLink}>Privacy Policy</span>
        </div>

        <div className={s.socials}>
          <span className={s.navColTitle}>Connect</span>
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className={s.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── Bottom: legal ────────────────────────────────── */}
      <div className={s.bottom}>
        <span className={s.legal}>
          © {new Date().getFullYear()} Maison Velour. All rights reserved.
        </span>
        <span className={s.atelier}>Paris & Grasse, France</span>
      </div>
    </footer>
  );
}
