import { useEffect, useRef } from "react";
import s from "./Cursor.module.css";

const TRAIL_COUNT = 4;
const SPEED_THRESHOLD = 400; // px/s — trail activates above this
const TRAIL_INTERVAL = 100; // ms

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let lastX = mouseX;
    let lastY = mouseY;
    let lastT = performance.now();
    let speed = 0;
    let raf = 0;

    const trailHistory: { x: number; y: number; t: number }[] = [];

    function onMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor!.dataset.hidden = "false";

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="approach"]',
      );
      cursor!.dataset.state = interactive ? "approach" : "rest";
    }
    function onDown() {
      cursor!.dataset.state = "contact";
    }
    function onUp(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="approach"]',
      );
      cursor!.dataset.state = interactive ? "approach" : "rest";
    }
    function onLeave() {
      cursor!.dataset.hidden = "true";
    }
    function onEnter() {
      cursor!.dataset.hidden = "false";
    }

    function tick() {
      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      const dx = mouseX - lastX;
      const dy = mouseY - lastY;
      const inst = (Math.hypot(dx, dy) / dt) * 1000; // px/s
      speed = speed * 0.7 + inst * 0.3;
      lastX = mouseX;
      lastY = mouseY;
      lastT = now;

      cursor!.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

      // Trail logic
      if (speed > SPEED_THRESHOLD) {
        if (
          trailHistory.length === 0 ||
          now - trailHistory[trailHistory.length - 1].t > TRAIL_INTERVAL
        ) {
          trailHistory.push({ x: mouseX, y: mouseY, t: now });
          if (trailHistory.length > TRAIL_COUNT) trailHistory.shift();
        }
      }

      trailRefs.current.forEach((tr, i) => {
        if (!tr) return;
        const point = trailHistory[trailHistory.length - 1 - i];
        if (point && now - point.t < 600) {
          const age = (now - point.t) / 600;
          const opacity = Math.max(0, 0.3 * (1 - age) * Math.pow(0.7, i));
          tr.style.opacity = String(opacity);
          tr.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
        } else {
          tr.style.opacity = "0";
        }
      });

      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className={s.trail}
        />
      ))}
      <div ref={cursorRef} className={s.cursor} data-state="rest" data-hidden="true" />
    </>
  );
}
