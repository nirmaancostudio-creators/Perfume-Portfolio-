import { useEffect, type RefObject } from "react";

interface Options {
  /** Selector for child elements to stagger (default: own element). */
  selector?: string;
  /** ms between each child reveal */
  stagger?: number;
  /** ms total for each child's transition */
  duration?: number;
  /** y offset (px) before reveal */
  yOffset?: number;
  /** rootMargin for IntersectionObserver */
  rootMargin?: string;
  /** threshold */
  threshold?: number;
  /** unobserve after reveal */
  once?: boolean;
}

/**
 * IntersectionObserver-based reveal. Adds an inline style transition
 * + sets opacity/translateY on the targets.
 */
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    selector,
    stagger = 60,
    duration = 800,
    yOffset = 24,
    rootMargin = "0px 0px -10% 0px",
    threshold = 0.15,
    once = true,
  }: Options = {},
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets: HTMLElement[] = selector
      ? Array.from(root.querySelectorAll<HTMLElement>(selector))
      : [root];
    if (targets.length === 0) return;

    targets.forEach((t) => {
      t.style.opacity = "0";
      t.style.transform = `translateY(${yOffset}px)`;
      t.style.willChange = "opacity, transform";
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          targets.forEach((t, i) => {
            t.style.transition = `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${
              i * stagger
            }ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${i * stagger}ms`;
            t.style.opacity = "1";
            t.style.transform = "translateY(0)";
          });
          if (once) io.disconnect();
        });
      },
      { rootMargin, threshold },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [ref, selector, stagger, duration, yOffset, rootMargin, threshold, once]);
}
