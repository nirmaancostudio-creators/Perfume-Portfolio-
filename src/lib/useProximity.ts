import { useEffect, useRef, useState, type RefObject } from "react";

interface ProximityState {
  distance: number;
  isApproach: boolean;
  isContact: boolean;
}

/**
 * Tracks cursor distance to a ref'd element.
 * approach: cursor within `approachRadius` (default 80px)
 * contact:  cursor inside the element bounds
 */
export function useProximity<T extends HTMLElement>(
  ref: RefObject<T | null>,
  approachRadius = 80,
): ProximityState {
  const [state, setState] = useState<ProximityState>({
    distance: Infinity,
    isApproach: false,
    isContact: false,
  });
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef<ProximityState>(state);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function onMove(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = Math.max(r.left, Math.min(e.clientX, r.right));
      const cy = Math.max(r.top, Math.min(e.clientY, r.bottom));
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const distance = Math.hypot(dx, dy);
      const isContact =
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom;
      const isApproach = distance <= approachRadius;
      targetRef.current = { distance, isApproach, isContact };

      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          setState(targetRef.current);
        });
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [ref, approachRadius]);

  return state;
}
