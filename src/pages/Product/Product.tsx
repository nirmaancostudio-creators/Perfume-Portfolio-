import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import clsx from "clsx";
import s from "./Product.module.css";
import { FRAGRANCES, getFragrance } from "../../data/fragrances";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
// MagneticButton used in cart sidebar only

const SIZES = [30, 50, 100] as const;
type Size = (typeof SIZES)[number];

function orbitStyle(angleDeg: number): React.CSSProperties {
  const a = (angleDeg * Math.PI) / 180;
  const x = 50 + 50 * Math.cos(a);
  const y = 50 + 50 * Math.sin(a);
  return { left: `${x}%`, top: `${y}%` };
}

export default function Product() {
  const { slug } = useParams();
  const fragrance = (slug && getFragrance(slug)) || FRAGRANCES[0];
  const [size, setSize] = useState<Size>(50);
  const [cartOpen, setCartOpen] = useState(false);
  const arcRef = useRef<SVGSVGElement>(null);

  // Arc slider drag
  useEffect(() => {
    const el = arcRef.current;
    if (!el) return;
    let dragging = false;
    function place(clientX: number) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      const idx = Math.round(t * (SIZES.length - 1));
      setSize(SIZES[idx]);
    }
    function down(e: PointerEvent) { dragging = true; el!.setPointerCapture(e.pointerId); place(e.clientX); }
    function move(e: PointerEvent) { if (dragging) place(e.clientX); }
    function up(e: PointerEvent) { dragging = false; try { el!.releasePointerCapture(e.pointerId); } catch {/* noop */} }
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

  const sizeIdx = SIZES.indexOf(size);
  const arcT = sizeIdx / (SIZES.length - 1);
  // Deeper arc: control point pulled way up, endpoints near bottom
  // Arc geometry — fixed coordinate space, never stretched
  const arcW = 280, arcH = 80;
  const arcStartX = 12, arcEndX = arcW - 12;
  const arcBaseY = 70, arcCtrlY = 10; // apex at y=10, base at y=70 → 60px rise
  const arcPath = `M ${arcStartX} ${arcBaseY} Q ${arcW / 2} ${arcCtrlY}, ${arcEndX} ${arcBaseY}`;
  // Exact quadratic bezier point at t
  const bx = (t: number) =>
    (1-t)*(1-t)*arcStartX + 2*(1-t)*t*(arcW/2) + t*t*arcEndX;
  const by = (t: number) =>
    (1-t)*(1-t)*arcBaseY  + 2*(1-t)*t*arcCtrlY  + t*t*arcBaseY;
  const dotX = bx(arcT);
  const dotY = by(arcT);
  // Active path — from start to dot position
  const arcActivePath = arcT > 0
    ? `M ${arcStartX} ${arcBaseY} Q ${arcW / 2} ${arcCtrlY}, ${dotX} ${dotY}`
    : "";
  // Snap tick positions
  const snapTicks = SIZES.map((_, i) => {
    const t = i / (SIZES.length - 1);
    return { x: bx(t), y: by(t) };
  });

  const price = Math.round(
    fragrance.price * (size === 30 ? 0.7 : size === 50 ? 1 : 1.6),
  );

  const familyLabel =
    fragrance.family === "him"
      ? "For Him"
      : fragrance.family === "her"
        ? "For Her"
        : "Unisex";

  // Tint the background using the fragrance hex at very low opacity
  const tintVar = `--tint: ${fragrance.hex}18`;

  return (
    <div className={s.page}>
      {/* ── Intro: full-height product hero ────────────────── */}
      <section className={s.intro}>
        <div className={s.introBg} aria-hidden="true" style={{ [tintVar]: "" } as React.CSSProperties} />
        <div className={s.introHorizon} aria-hidden="true" />

        <div className={s.introTop}>
          <span className={s.introTopLabel}>06 — Product</span>
          <span className={s.introTopLabel}>{familyLabel} · Eau de Parfum</span>
        </div>

        <div className={s.introStage}>
          {/* Bottle column */}
          <div className={s.bottleColumn}>
            <span className={s.bgName} aria-hidden="true">{fragrance.name}</span>

            <div className={s.bottleFrame}>
              {/* Orbit rings with note labels */}
              <div className={s.orbitSystem} aria-hidden="true">
                <div className={s.orbitRing}>
                  {fragrance.baseNotes.map((n, i) => (
                    <span
                      key={n}
                      className={s.orbitNote}
                      style={orbitStyle((360 / fragrance.baseNotes.length) * i)}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className={s.orbitRing}>
                  {fragrance.heartNotes.map((n, i) => (
                    <span
                      key={n}
                      className={s.orbitNote}
                      style={orbitStyle((360 / fragrance.heartNotes.length) * i + 45)}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className={s.orbitRing}>
                  {fragrance.topNotes.map((n, i) => (
                    <span
                      key={n}
                      className={s.orbitNote}
                      style={orbitStyle((360 / fragrance.topNotes.length) * i + 90)}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Real bottle image with fallback */}
              <img
                src={fragrance.image}
                alt={`${fragrance.name} bottle`}
                className={s.bottleImg}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                  const fb = e.currentTarget.nextElementSibling as HTMLElement | null;
                  if (fb) fb.style.display = "block";
                }}
              />
              <div className={s.bottleFallback} style={{ display: "none" }} aria-hidden="true" />
            </div>
          </div>

          {/* Copy column */}
          <div className={s.copyColumn}>
            <p className={s.introLabel}>Velour — {fragrance.name}</p>
            <h1 className={s.productName}>{fragrance.name}</h1>
            <p className={s.productTagline}>{fragrance.tagline}</p>
            <p className={s.productFamily}>{familyLabel} · Eau de Parfum · {size} ml</p>
          </div>
        </div>
      </section>

      {/* ── Detail: story + purchase ────────────────────────── */}
      <section className={s.detail}>
        {/* Story column */}
        <div className={s.storyCol}>
          <p className={s.storyText}>{fragrance.story}</p>

          <div className={s.notesBlock}>
            <div className={s.noteRow}>
              <span className={s.noteLabel}>Top</span>
              <span className={s.noteValues}>{fragrance.topNotes.join("  ·  ")}</span>
            </div>
            <div className={s.noteRow}>
              <span className={s.noteLabel}>Heart</span>
              <span className={s.noteValues}>{fragrance.heartNotes.join("  ·  ")}</span>
            </div>
            <div className={s.noteRow}>
              <span className={s.noteLabel}>Base</span>
              <span className={s.noteValues}>{fragrance.baseNotes.join("  ·  ")}</span>
            </div>
          </div>
        </div>

        {/* Purchase column */}
        <div className={s.purchaseCol}>
          <div className={s.priceDisplay}>
            <span className={s.priceAmount}>${price}</span>
            <span className={s.priceUnit}>{size} ml · Eau de Parfum</span>
          </div>

          <div className={s.arcWrap}>
            <p className={s.sizeLabel}>Choose size</p>
            <div className={s.arcSvgWrap}>
              <svg
                ref={arcRef}
                className={s.arc}
                viewBox={`0 0 ${arcW} ${arcH}`}
                preserveAspectRatio="xMidYMid meet"
                role="slider"
                aria-valuemin={0}
                aria-valuemax={2}
                aria-valuenow={sizeIdx}
                aria-label="Bottle size"
              >
                <path className={s.arcTrack} d={arcPath} />
                {arcActivePath && <path className={s.arcActive} d={arcActivePath} />}
                {snapTicks.map((tick, i) => (
                  <line
                    key={i}
                    className={s.arcSnapTick}
                    x1={tick.x} y1={tick.y - 4}
                    x2={tick.x} y2={tick.y + 4}
                  />
                ))}
                <circle className={s.arcDotRing} cx={dotX} cy={dotY} r={9} />
                <circle className={s.arcDot} cx={dotX} cy={dotY} r={4} />
              </svg>
              {/* Labels pinned by tick x-positions as % of viewBox width */}
              <div className={s.sizeLabels}>
                {SIZES.map((sz, i) => {
                  const t = i / (SIZES.length - 1);
                  const xPct = (bx(t) / arcW) * 100;
                  return (
                    <span
                      key={sz}
                      className={s.sizeLabel_item}
                      data-active={sz === size}
                      style={{ left: `${xPct}%` }}
                    >
                      {sz} ml
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={s.cta}>
            <button className={s.ctaAdd} onClick={() => setCartOpen(true)}>
              Add to bag
            </button>
            <Link to="/collection" className={s.ctaBack}>
              ← Collection
            </Link>
          </div>
        </div>
      </section>

      {/* ── Cart sidebar ────────────────────────────────────── */}
      <aside className={clsx(s.cart, cartOpen && s.cartOpen)} aria-hidden={!cartOpen}>
        <div className={s.cartHead}>
          <span className={s.cartTitle}>Bag</span>
          <button className={s.cartClose} onClick={() => setCartOpen(false)}>
            Close
          </button>
        </div>

        <div className={s.cartItem}>
          <img
            src={fragrance.image}
            alt={fragrance.name}
            className={s.cartThumb}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.opacity = "0";
            }}
          />
          <div>
            <span className={s.cartName}>{fragrance.name}</span>
            <p className={s.cartMeta}>{size} ml · Eau de Parfum</p>
            <p className={s.cartMeta} style={{ marginTop: 8 }}>${price}</p>
          </div>
        </div>

        <div className={s.cartTotal}>
          <span>Total</span>
          <span>${price}</span>
        </div>

        <MagneticButton tone="solid">Proceed to checkout</MagneticButton>
      </aside>
    </div>
  );
}
