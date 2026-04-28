import { useMemo, useState } from "react";
import clsx from "clsx";
import s from "./Reviews.module.css";
import { REVIEWS, type Review } from "../../data/reviews";
import { PRESS } from "../../data/press";
import SilverRating from "../../components/SilverRating/SilverRating";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Placed extends Review {
  topPct: number;
  leftPct: number;
  scale: number;
  opacity: number;
}

function placeReviews(reviews: Review[]): Placed[] {
  const r = mulberry32(42);
  return reviews.map((rev) => ({
    ...rev,
    topPct: 6 + Math.floor(r() * 80),
    leftPct: 6 + Math.floor(r() * 60),
    scale: 0.7 + r() * 0.6,
    opacity: 0.55 + r() * 0.45,
  }));
}

export default function Reviews() {
  const placed = useMemo(() => placeReviews(REVIEWS), []);
  const [open, setOpen] = useState<Placed | null>(null);

  return (
    <div className={s.page}>
      <section className={s.intro}>
        <div className={s.introBg} aria-hidden="true" />
        <div className={s.introHorizon} aria-hidden="true" />

        <div className={s.introTop}>
          <span className={s.introTopLabel}>05 — Reviews</span>
          <span className={s.introTopLabel}>Velour · Community</span>
        </div>

        <div className={s.introBottom}>
          <p className={s.eyebrow}>Words from those who wear it.</p>
          <h1 className={s.title}>
            What people <em>say</em><br />
            when they wear it.
          </h1>
        </div>
      </section>

      <section className={s.canvas} aria-label="Reader reviews">
        {placed.map((rev) => (
          <button
            key={rev.id}
            className={s.frag}
            style={{
              top: `${rev.topPct}%`,
              left: `${rev.leftPct}%`,
              fontSize: `clamp(16px, ${rev.scale * 2.2}vw, ${Math.round(rev.scale * 36)}px)`,
              opacity: rev.opacity,
            }}
            onClick={() => setOpen(rev)}
            data-cursor="approach"
          >
            {rev.fragment}
          </button>
        ))}
      </section>

      <section className={s.press} aria-labelledby="press-heading">
        <p className={s.pressEyebrow} id="press-heading">As seen in</p>
        <div className={s.pressGrid}>
          {PRESS.map((p) => (
            <span key={p.name} className={s.pressName}>
              {p.name}
            </span>
          ))}
        </div>
      </section>

      <div
        className={clsx(s.modal, open && s.modalOpen)}
        onClick={() => setOpen(null)}
        role="dialog"
        aria-modal="true"
        aria-label="Full review"
      >
        {open && (
          <div className={s.modalCard} onClick={(e) => e.stopPropagation()}>
            <p className={s.modalQuote}>{open.full}</p>
            <div className={s.modalRule} />
            <div className={s.modalMeta}>
              <span>— {open.author} · {open.source}</span>
              <SilverRating value={open.rating} />
            </div>
            <button className={s.modalClose} onClick={() => setOpen(null)}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
