import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import clsx from "clsx";
import s from "./SceneCut.module.css";

/**
 * 200–460ms #020714 sweep on every route change.
 * Provides the cinematic cut between scenes (S4).
 */
export default function SceneCut() {
  const location = useLocation();
  const [flashKey, setFlashKey] = useState(0);
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (first) {
      setFirst(false);
      return;
    }
    setFlashKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return <div key={flashKey} className={clsx(s.cut, !first && s.flash)} aria-hidden="true" />;
}
