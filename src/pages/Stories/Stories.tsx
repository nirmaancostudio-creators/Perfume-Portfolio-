import { useEffect, useRef, useState } from "react";
import s from "./Stories.module.css";
import { CHAPTERS } from "../../data/stories";

export default function Stories() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIds, setActiveIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const lines = Array.from(root.querySelectorAll<HTMLElement>(`.${s.line}`));
    const io = new IntersectionObserver(
      (entries) => {
        setActiveIds((prev) => {
          const next = new Set(prev);
          entries.forEach((e) => {
            const id = (e.target as HTMLElement).dataset.id!;
            if (e.isIntersecting) next.add(id);
          });
          return next;
        });
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: 0 },
    );
    lines.forEach((l) => io.observe(l));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={s.page}>
      <section className={s.intro}>
        <div className={s.introBg} aria-hidden="true" />
        <div className={s.introHorizon} aria-hidden="true" />
        <span className={s.introIndex} aria-hidden="true">03</span>

        <div className={s.introTop}>
          <span className={s.introTopLabel}>03 — Scent Stories</span>
          <span className={s.introTopLabel}>Velour · House Notes</span>
        </div>

        <div className={s.introBottom}>
          <p className={s.eyebrow}>A small library of the invisible.</p>
          <h1 className={s.title}>
            Written<br />
            in <em>light</em><br />
            and memory.
          </h1>
        </div>
      </section>

      {CHAPTERS.map((ch) => (
        <section key={ch.number} className={s.chapter}>
          <div
            className={s.bg}
            style={{ backgroundImage: `url(${ch.background})` }}
            aria-hidden="true"
          />
          <div className={s.chapRail} aria-hidden="true">
            <span className={s.chapNum}>{ch.number}</span>
          </div>
          <div className={s.chapBody}>
            <div className={s.chapHeader}>
              <p className={s.chapEyebrow}>Chapter {ch.number}</p>
              <h2 className={s.chapTitle}>{ch.title}</h2>
            </div>
            {ch.paragraphs.map((p, i) => {
              const id = `${ch.number}-${i}`;
              const active = activeIds.has(id);
              const past = !active && Array.from(activeIds).some((aid) => {
                const [c, n] = aid.split("-");
                if (c < ch.number) return true;
                if (c === ch.number && Number(n) > i) return true;
                return false;
              });
              const state = active ? "active" : past ? "past" : "future";
              return (
                <p key={id} className={s.line} data-id={id} data-state={state}>
                  {p}
                </p>
              );
            })}
          </div>
          <div className={s.chapSep} aria-hidden="true" />
        </section>
      ))}
    </div>
  );
}
