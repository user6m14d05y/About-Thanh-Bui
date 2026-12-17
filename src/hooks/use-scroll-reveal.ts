import { useEffect } from "react";
import { usePrefersReducedMotion } from "./use-reduced-motion";

/**
 * Reveals `[data-reveal]` elements once as they enter the viewport.
 * Combines `IntersectionObserver` with a lightweight rAF scroll sweep so fast
 * jumps and anchor navigation (`#skills`, `#projects`, `#contact`) never leave
 * an element hidden. Automatically unsubscribes once all items are revealed.
 */
export function useScrollReveal(dep?: unknown) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduced || typeof IntersectionObserver === "undefined") {
      root.classList.remove("reveal-ready");
      nodes.forEach((el) => {
        el.dataset.visible = "true";
      });
      return;
    }

    const pending = new Set<HTMLElement>();
    const revealVisibleNow = () => {
      const limit = (window.innerHeight || 800) * 0.94;
      for (const el of nodes) {
        if (el.dataset.visible === "true") {
          pending.delete(el);
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          el.dataset.visible = "true";
          pending.delete(el);
        } else {
          pending.add(el);
        }
      }
    };

    revealVisibleNow();
    root.classList.add("reveal-ready");

    if (pending.size === 0) return;

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.visible = "true";
            pending.delete(target);
            io.unobserve(target);
          }
        }
      },
      {
        rootMargin: "0px 0px -32px 0px",
        threshold: 0.01,
      },
    );

    pending.forEach((el) => io.observe(el));

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const el of Array.from(pending)) {
          if (el.getBoundingClientRect().top <= (window.innerHeight || 800) * 0.94) {
            el.dataset.visible = "true";
            pending.delete(el);
            io.unobserve(el);
          }
        }
        if (pending.size === 0) {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, dep]);
}
