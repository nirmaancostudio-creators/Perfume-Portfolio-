import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import s from "./Home.module.css";
import { FRAGRANCES } from "../../data/fragrances";
import { gsap, ScrollTrigger } from "../../lib/smoothScroll";

const FEATURED = FRAGRANCES.slice(0, 3);

export default function Home() {
  const pullRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero headline staggered entrance ──────────────────
      if (heroRef.current) {
        const stage = heroRef.current.querySelector(`.${s.stage}`);
        const dock = heroRef.current.querySelector(`.${s.dock}`);
        const tagline = heroRef.current.querySelector(`.${s.tagline}`);
        const lines = heroRef.current.querySelectorAll(
          `.${s.line1}, .${s.line2}, .${s.line3}`
        );
        const eyebrow = heroRef.current.querySelector(`.${s.eyebrow}`);

        if (stage) {
          // Initial state
          gsap.set([eyebrow, ...Array.from(lines), tagline, dock].filter(Boolean), {
            opacity: 0,
            y: 30,
          });

          const tl = gsap.timeline({ delay: 2.6 });

          if (eyebrow) {
            tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
          }

          tl.to(Array.from(lines), {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
          }, "-=0.4");

          if (tagline) {
            tl.to(tagline, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=0.5");
          }
          if (dock) {
            tl.to(dock, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4");
          }
        }
      }

      // ── Pull quote reveal ─────────────────────────────────
      if (pullRef.current) {
        const pullText = pullRef.current.querySelector(`.${s.pullText}`);
        const pullSide = pullRef.current.querySelector(`.${s.pullSide}`);

        if (pullText) {
          gsap.set(pullText, { opacity: 0, y: 40 });
          ScrollTrigger.create({
            trigger: pullText,
            start: "top 82%",
            once: true,
            onEnter: () => {
              gsap.to(pullText, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
              });
            },
          });
        }

        if (pullSide) {
          gsap.set(pullSide, { opacity: 0, y: 24 });
          ScrollTrigger.create({
            trigger: pullSide,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(pullSide, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                delay: 0.3,
                ease: "power3.out",
              });
            },
          });
        }
      }

      // ── Featured cards stagger ────────────────────────────
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(`.${s.card}`);
        const featuredHead = cardsRef.current
          .closest(`.${s.featured}`)
          ?.querySelector(`.${s.featuredHead}`);

        if (featuredHead) {
          gsap.set(featuredHead, { opacity: 0, y: 30 });
          ScrollTrigger.create({
            trigger: featuredHead,
            start: "top 82%",
            once: true,
            onEnter: () => {
              gsap.to(featuredHead, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
              });
            },
          });
        }

        cards.forEach((card, i) => {
          gsap.set(card, { opacity: 0, y: 50 });
          ScrollTrigger.create({
            trigger: card,
            start: "top 88%",
            once: true,
            onEnter: () => {
              gsap.to(card, {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: i * 0.15,
                ease: "power3.out",
              });
            },
          });
        });
      }

      // ── Manifesto reveal ──────────────────────────────────
      if (manifestoRef.current) {
        const manifestoText = manifestoRef.current.querySelector(
          `.${s.manifestoText}`
        );
        const manifestoLinks = manifestoRef.current.querySelectorAll(
          `.${s.manifestoLink}`
        );
        const manifestoRail = manifestoRef.current.querySelector(
          `.${s.manifestoRail}`
        );

        if (manifestoRail) {
          gsap.set(manifestoRail, { opacity: 0 });
          ScrollTrigger.create({
            trigger: manifestoRail,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap.to(manifestoRail, {
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
              });
            },
          });
        }

        if (manifestoText) {
          gsap.set(manifestoText, { opacity: 0, y: 32 });
          ScrollTrigger.create({
            trigger: manifestoText,
            start: "top 82%",
            once: true,
            onEnter: () => {
              gsap.to(manifestoText, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
              });
            },
          });
        }

        manifestoLinks.forEach((link, i) => {
          gsap.set(link, { opacity: 0, x: -20 });
          ScrollTrigger.create({
            trigger: link,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.to(link, {
                opacity: 1,
                x: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out",
              });
            },
          });
        });
      }

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className={s.page}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section ref={heroRef} className={s.hero}>
        <div className={s.atmosphere} aria-hidden="true" />
        <div className={s.grain} aria-hidden="true" />
        <div className={s.horizon} aria-hidden="true" />
        <span className={s.watermark} aria-hidden="true">VELOUR</span>

        <div className={s.topMeta}>
          <span>Maison de Parfum · Paris &amp; Grasse</span>
          <span>MMXXV — Volume One</span>
        </div>

        <div className={s.stage}>
          <h1 className={s.headline}>
            <span className={s.eyebrow}>A new fragrance house</span>
            <span className={s.line1}>Wear</span>
            <span className={s.line2}>the</span>
            <span className={s.line3}>Invisible.</span>
          </h1>

          <p className={s.tagline}>
            Six compositions. One quiet world.<br />
            Rested ninety days. Bottled by hand.
          </p>
        </div>

        <div className={s.dock}>
          <div className={s.scrollCue}>
            <span>Scroll to enter</span>
            <span className={s.scrollLine} aria-hidden="true" />
          </div>
          <div className={s.dockRight}>
            <span>Est. 2025</span>
            <span>Eaux de Parfum · 30 / 50 / 100 ml</span>
          </div>
        </div>
      </section>

      {/* ── Pull Quote ───────────────────────────────────────── */}
      <section ref={pullRef} className={s.pull}>
        <div className={s.pullInner}>
          <p className={s.pullText}>
            A perfume is the only thing you wear that arrives in a room
            <em> before you do</em> — and leaves <em>after you go</em>.
          </p>
          <div className={s.pullSide}>
            <p className={s.pullEyebrow}>On perfume</p>
            <p className={s.pullAttr}>Velour, House Notes</p>
          </div>
        </div>
      </section>

      {/* ── Featured ─────────────────────────────────────────── */}
      <section className={s.featured}>
        <div className={s.featuredHead}>
          <h2 className={s.featuredTitle}>
            Three openings<br /><em>from the collection</em>.
          </h2>
          <Link to="/collection" className={s.featuredLink} data-cursor="approach">
            Walk through all six →
          </Link>
        </div>

        <div ref={cardsRef} className={s.cards}>
          {FEATURED.map((f, i) => (
            <Link
              key={f.slug}
              to={`/product/${f.slug}`}
              className={s.card}
              data-cursor="approach"
            >
              <div className={s.cardImgWrap}>
                <img
                  src={f.image}
                  alt={`${f.name} — ${f.tagline}`}
                  className={s.cardImg}
                  loading="lazy"
                />
              </div>
              <div className={s.cardBody}>
                <p className={s.cardIdx}>
                  {String(i + 1).padStart(2, "0")} / 06 ·{" "}
                  {f.family === "him" ? "For Him" : f.family === "her" ? "For Her" : "Unisex"}
                </p>
                <h3 className={s.cardName}>{f.name}</h3>
                <p className={s.cardTag}>{f.tagline}</p>
                <span className={s.cardArrow} aria-hidden="true">View →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Manifesto / Invite ───────────────────────────────── */}
      <section ref={manifestoRef} className={s.manifesto}>
        <div className={s.manifestoRail}>
          <span className={s.manifestoNum}>House</span>
          <div className={s.manifestoLine} />
        </div>

        <div className={s.manifestoBody}>
          <p className={s.manifestoText}>
            We do not write fragrances to be admired.
            We write them to be <em>remembered</em> — once, by one person,
            on a stairwell, three hours later.
          </p>

          <nav className={s.manifestoLinks} aria-label="Site navigation">
            <Link to="/stories" className={s.manifestoLink} data-cursor="approach">
              <span>Read the scent stories</span>
              <span className={s.manifestoLinkArrow}>→</span>
            </Link>
            <Link to="/ritual" className={s.manifestoLink} data-cursor="approach">
              <span>How to wear it</span>
              <span className={s.manifestoLinkArrow}>→</span>
            </Link>
            <Link to="/collection" className={s.manifestoLink} data-cursor="approach">
              <span>Browse the collection</span>
              <span className={s.manifestoLinkArrow}>→</span>
            </Link>
            <Link to="/contact" className={s.manifestoLink} data-cursor="approach">
              <span>Make an enquiry</span>
              <span className={s.manifestoLinkArrow}>→</span>
            </Link>
          </nav>
        </div>
      </section>
    </div>
  );
}

