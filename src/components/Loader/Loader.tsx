import { useEffect, useState } from "react";
import s from "./Loader.module.css";
import clsx from "clsx";

const LETTERS = ["V", "E", "L", "O", "U", "R"];
const SESSION_KEY = "velour:loaded";

interface Props {
  onDone?: () => void;
}

export default function Loader({ onDone }: Props) {
  const seen = typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1";
  const [phase, setPhase] = useState<"void" | "letters" | "flip" | "gone">(
    seen ? "gone" : "void",
  );

  useEffect(() => {
    if (seen) {
      onDone?.();
      return;
    }
    const t1 = setTimeout(() => setPhase("letters"), 800);
    const t2 = setTimeout(() => setPhase("flip"), 1400);
    const t3 = setTimeout(() => {
      setPhase("gone");
      sessionStorage.setItem(SESSION_KEY, "1");
      onDone?.();
    }, 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone, seen]);

  if (seen) return null;

  return (
    <div className={clsx(s.loader, phase === "gone" && s.gone)} aria-hidden="true">
      <div className={s.sweep} />
      <div
        className={clsx(
          s.wordmark,
          (phase === "letters" || phase === "flip") && s.visible,
          phase === "flip" && s.flip,
        )}
      >
        {LETTERS.map((ch, i) => (
          <span
            key={i}
            className={clsx(s.letter, phase !== "void" && s.in)}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            {ch}
          </span>
        ))}
      </div>
      <div className={clsx(s.exit, phase === "flip" && s.out)} />
    </div>
  );
}
