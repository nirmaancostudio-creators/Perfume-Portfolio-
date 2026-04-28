import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import s from "./ScrollProgress.module.css";

const PAGE_LABEL: Record<string, string> = {
  "/": "Immersion",
  "/collection": "The Collection",
  "/stories": "Scent Stories",
  "/ritual": "The Ritual",
  "/reviews": "Reviews",
  "/contact": "Contact",
};

export default function ScrollProgress() {
  const location = useLocation();
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    function tick() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      if (dotRef.current) dotRef.current.style.top = `${p * 100}%`;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const label =
    PAGE_LABEL[location.pathname] ??
    (location.pathname.startsWith("/product") ? "Product" : "Velour");

  return (
    <div className={s.rail} aria-hidden="true">
      <div ref={dotRef} className={s.dot} />
      <span className={s.label}>{label}</span>
    </div>
  );
}
