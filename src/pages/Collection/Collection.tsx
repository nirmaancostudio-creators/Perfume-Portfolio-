import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import s from "./Collection.module.css";
import { FRAGRANCES, type Family } from "../../data/fragrances";
import { gsap, ScrollTrigger } from "../../lib/smoothScroll";
import MagneticButton from "../../components/MagneticButton/MagneticButton";

const FILTER_ORDER: Family[] = ["him", "unisex", "her"];
const FILTER_LABEL: Record<Family, string> = {
  him: "Him",
  unisex: "Unisex",
  her: "Her",
};

export default function Collection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Family>("unisex");
  const [activeIdx, setActiveIdx] = useState(0);
  const filtered = useMemo(
    () => FRAGRANCES.filter((f) => f.family === filter),
    [filter],
  );

  useEffect(() => {
    if (!sceneRef.current || !trackRef.current) return;
    if (window.matchMedia("(max-width: 760px)").matches) return;
    const panels = trackRef.current.querySelectorAll(`.${s.panel}`);
    const total = panels.length;
    if (total === 0) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        x: () => -(window.innerWidth * (total - 1)),
        ease: "none",
        scrollTrigger: {
          trigger: sceneRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${window.innerWidth * (total - 1)}`,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const idx = Math.round(self.progress * (total - 1));
            setActiveIdx(idx);
          },
        },
      });
      ScrollTrigger.refresh();
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, sceneRef);
    return () => ctx.revert();
  }, [filtered.length]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 760px)").matches) return;
    if (!trackRef.current) return;
    const panels = Array.from(trackRef.current.querySelectorAll<HTMLElement>(`.${s.panel}`));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = panels.indexOf(e.target as HTMLElement);
            if (i >= 0) setActiveIdx(i);
          }
        });
      },
      { threshold: 0.5 },
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, [filtered.length]);

  const dragRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = dragRef.current;
    if (!el) return;
    let dragging = false;
    function place(clientX: number) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      const idx = Math.round(t * (FILTER_ORDER.length - 1));
      setFilter(FILTER_ORDER[idx]);
    }
    function down(e: PointerEvent) {
      dragging = true;
      el!.setPointerCapture(e.pointerId);
      place(e.clientX);
    }
    function move(e: PointerEvent) {
      if (!dragging) return;
      place(e.clientX);
    }
    function up(e: PointerEvent) {
      dragging = false;
      try { el!.releasePointerCapture(e.pointerId); } catch {/* noop */}
    }
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  // Slide the highlight to the correct segment (0%, 33.33%, 66.67%)
  const segIdx = FILTER_ORDER.indexOf(filter);
  const dotLeft = `calc(${segIdx} * 100% / 3)`;

  return (
    <div className={s.page}>
      <section className={s.intro}>
        <div className={s.introBg} aria-hidden="true" />
        <div className={s.introHorizon} aria-hidden="true" />
        <span className={s.introWatermark} aria-hidden="true">Collection</span>

        <div className={s.introTop}>
          <span className={s.introTopLeft}>02 — The Collection</span>
          <span className={s.introTopRight}>Maison Velour · MMXXV</span>
        </div>

        <div className={s.introBottom}>
          <p className={s.eyebrow}>Six compositions, written slowly.</p>
          <h1 className={s.title}>
            Each scent<br />
            is a <em>room</em>.
          </h1>

          <div className={s.filter}>
            <span className={s.activeLabel}>
              Showing <strong>{FILTER_LABEL[filter]}</strong>
            </span>
            <div className={s.filterWrap}>
              <div
                ref={dragRef}
                className={s.filterTrack}
                role="slider"
                aria-valuemin={0}
                aria-valuemax={2}
                aria-valuenow={segIdx}
                aria-label="Filter by family"
              >
                <span className={s.filterDot} style={{ left: dotLeft }} />
              </div>
              <div className={s.filterLabels}>
                {FILTER_ORDER.map((f) => (
                  <span
                    key={f}
                    data-active={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {FILTER_LABEL[f]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={sceneRef} className={s.horizonScene}>
        <div ref={trackRef} className={s.track}>
          {filtered.map((f, i) => (
            <div
              key={f.slug}
              className={s.panel}
              data-active={i === activeIdx}
              data-near={Math.abs(i - activeIdx) <= 1}
              style={{ background: `linear-gradient(160deg, ${f.hex}22 0%, var(--void) 60%)` }}
            >
              <span className={s.bgName} aria-hidden="true">{f.name}</span>

              <div className={s.copy}>
                <p className={s.indexNum}>
                  {String(i + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")} · {f.family === "him" ? "For Him" : f.family === "her" ? "For Her" : "Unisex"}
                </p>
                <h2 className={s.name}>{f.name}</h2>
                <p className={s.tagline}>{f.tagline}</p>
                <p className={s.notes}>
                  <b>Top</b> · {f.topNotes.join(" · ")}<br />
                  <b>Heart</b> · {f.heartNotes.join(" · ")}<br />
                  <b>Base</b> · {f.baseNotes.join(" · ")}
                </p>
                <div className={s.priceRow}>
                  <span className={s.price}>${f.price} · 50 ml</span>
                  <Link to={`/product/${f.slug}`} style={{ display: "inline-flex" }}>
                    <MagneticButton tone="ghost">Explore</MagneticButton>
                  </Link>
                </div>
              </div>

              <div className={s.bottle}>
                <div className={s.bottleInner}>
                  <img
                    src={f.image}
                    alt={`${f.name} bottle`}
                    className={s.bottleImg}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className={s.panel}>
              <div className={s.copy}>
                <p className={s.indexNum}>—</p>
                <h2 className={s.name}>No fragrances</h2>
                <p className={s.tagline}>Drag the slider to view another family.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={s.outro}>
        <p className={s.outroText}>
          Drag the family slider above to walk<br />a different room of the maison.
        </p>
      </section>
    </div>
  );
}
