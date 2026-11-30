import { useEffect } from "react";

/**
 * Wires two scroll effects for the whole page:
 * - Parallax: every `[data-speed]` element is translated vertically by
 *   (distance of its parent's center from the viewport center) × speed.
 *   The parent is measured because the element itself is transformed.
 * - Reveal: every `[data-reveal]` element gets `.is-in` once it enters the viewport.
 * Both are skipped when the user prefers reduced motion.
 */
export function useScrollEffects(deps: unknown[] = []) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduce) {
      revealEls.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));

    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of layers) {
        const anchor = el.parentElement ?? el;
        const rect = anchor.getBoundingClientRect();
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;
        const speed = parseFloat(el.dataset.speed || "0");
        // Distance from viewport center, capped so layers never drift past
        // ~half a viewport (keeps framed mockups inside their panels).
        const dist = Math.max(-vh * 0.55, Math.min(vh * 0.55, rect.top + rect.height / 2 - vh / 2));
        const offset = dist * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      layers.forEach((el) => (el.style.transform = ""));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
