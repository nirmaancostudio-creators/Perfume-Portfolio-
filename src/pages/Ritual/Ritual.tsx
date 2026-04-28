import { useEffect, useRef, useState } from "react";
import s from "./Ritual.module.css";

interface Step {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    eyebrow: "The Ritual",
    title: "Wrist, neck, the small space behind the ear.",
    body:
      "Press once where the pulse rises. The warmth of the body opens the top notes — bergamot, pepper, the first quick light.",
  },
  {
    number: "02",
    eyebrow: "Wait",
    title: "Hold a breath. Let the volatile leave.",
    body:
      "Twenty seconds is enough. The bright top dries away and the heart begins — iris, jasmine, the fragrance settling into a colour.",
  },
  {
    number: "03",
    eyebrow: "Layer",
    title: "A second pulse. The clavicle. The hair.",
    body:
      "Layer never to overpower, but to extend. A few molecules in the hair last longer than skin — they are tomorrow's first impression.",
  },
  {
    number: "04",
    eyebrow: "Carry",
    title: "Walk. The fragrance does the rest.",
    body:
      "Velour is built for the long evening. The base — oud, amber, soft musk — will arrive in the room after you, and stay after you have gone.",
  },
];

function splitWords(text: string) {
  return text.split(/\s+/);
}

export default function Ritual() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const i = Number((e.target as HTMLElement).dataset.idx);
          if (e.isIntersecting) setActiveIdx(i);
        });
      },
      { threshold: 0.35 },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className={s.page}>
      <section className={s.intro}>
        <div className={s.introBg} aria-hidden="true" />
        <div className={s.introHorizon} aria-hidden="true" />

        <div className={s.introTop}>
          <span className={s.introTopLabel}>04 — The Ritual</span>
          <span className={s.introTopLabel}>Four movements</span>
        </div>

        <div className={s.introBottom}>
          <p className={s.eyebrow}>How to wear a fragrance.</p>
          <h1 className={s.title}>
            Applied<br />
            with <em>intention</em>.
          </h1>
        </div>
      </section>

      {STEPS.map((step, i) => (
        <section
          key={step.number}
          ref={(el) => { refs.current[i] = el; }}
          data-idx={i}
          data-flip={i % 2 !== 0}
          className={s.scene}
          data-active={activeIdx === i}
        >
          <span className={s.sceneBg} aria-hidden="true">{step.number}</span>

          <div className={s.numberWrap}>
            <svg className={s.svgRing} viewBox="0 0 200 200" aria-hidden="true">
              <circle className={s.ringBg} cx="100" cy="100" r="92" />
              <circle
                className={s.ringFill}
                cx="100"
                cy="100"
                r="92"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
                transform="rotate(-90 100 100)"
              />
            </svg>
            <span className={s.numText}>{step.number}</span>
          </div>

          <div className={s.copy}>
            <p className={s.stepEyebrow}>{step.eyebrow}</p>
            <h2 className={s.stepTitle}>
              {splitWords(step.title).map((w, j) => (
                <span
                  key={j}
                  className={s.word}
                  style={{ transitionDelay: `${200 + j * 32}ms` }}
                >
                  {w}&nbsp;
                </span>
              ))}
            </h2>
            <p className={s.stepBody}>
              {splitWords(step.body).map((w, j) => (
                <span
                  key={j}
                  className={s.word}
                  style={{ transitionDelay: `${500 + j * 22}ms` }}
                >
                  {w}&nbsp;
                </span>
              ))}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}
