import { useEffect, type RefObject } from "react";

interface Options {
  radius?: number;
  max?: number;
}

/**
 * Magnetic-pull: element translates toward cursor inside `radius` (60px default),
 * capped at `max` displacement (8px default). Springs back on leave.
 */
export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { radius = 60, max = 8 }: Options = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf: number | null = null;

    function onMove(e: MouseEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius + Math.max(r.width, r.height) / 2) {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.transition = "transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)";
          el.style.transform = "translate(0, 0)";
        });
        return;
      }
      const pull = Math.min(1, radius / Math.max(dist, 0.0001));
      const tx = Math.max(-max, Math.min(max, (dx * pull) / 4));
      const ty = Math.max(-max, Math.min(max, (dy * pull) / 4));
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transition = "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)";
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    }

    function onLeave() {
      if (!el) return;
      el.style.transition = "transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)";
      el.style.transform = "translate(0, 0)";
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, radius, max]);
}
