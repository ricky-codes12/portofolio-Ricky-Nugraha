import { useEffect } from "react";

// Reveals [data-reveal] elements once as they enter the viewport.
// Content stays visible without JavaScript or with reduced motion.
export function useReveal(dependency) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    document.documentElement.classList.add("has-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.shown = "true";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [dependency]);
}
