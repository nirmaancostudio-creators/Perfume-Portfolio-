import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import clsx from "clsx";
import s from "./Nav.module.css";

const ITEMS = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Collection" },
  { to: "/stories", label: "Stories" },
  { to: "/ritual", label: "Ritual" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [visible, setVisible] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    function reveal() {
      setVisible(true);
      window.removeEventListener("wheel", reveal);
      window.removeEventListener("touchmove", reveal);
      window.removeEventListener("scroll", reveal);
    }
    const t = setTimeout(reveal, 3200);
    window.addEventListener("wheel", reveal, { passive: true });
    window.addEventListener("touchmove", reveal, { passive: true });
    window.addEventListener("scroll", reveal, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("wheel", reveal);
      window.removeEventListener("touchmove", reveal);
      window.removeEventListener("scroll", reveal);
    };
  }, []);

  return (
    <>
      <header className={clsx(s.nav, visible && s.visible)}>
        <Link to="/" className={s.brand} aria-label="VELOUR home">
          VELOUR
        </Link>
        <nav className={s.links} aria-label="Primary">
          {ITEMS.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === "/"}
              className={({ isActive }) => clsx(s.link, isActive && s.linkActive)}
            >
              {it.label}
            </NavLink>
          ))}
        </nav>
        <button
          className={s.dot}
          aria-label="Open menu"
          onClick={() => setOverlayOpen(true)}
        />
      </header>

      <div
        className={clsx(s.overlay, overlayOpen && s.open)}
        role="dialog"
        aria-modal="true"
      >
        <button className={s.close} onClick={() => setOverlayOpen(false)}>
          Close
        </button>
        {ITEMS.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={s.overlayLink}
            onClick={() => setOverlayOpen(false)}
          >
            {it.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}
