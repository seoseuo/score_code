import { useLayoutEffect } from "react";
import { isMobileViewport } from "./useMobileViewport";

const STAGGER_MS = 120;

// Fades in every .project-reveal inside the container as it enters the screen.
export function useRevealOnScroll(containerRef, desktop) {
  useLayoutEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.IntersectionObserver
    )
      return;

    const elements = containerRef.current.querySelectorAll(".project-reveal");
    elements.forEach((element) => element.classList.add("reveal-pending"));
    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        // Mobile reorders the page with CSS, so follow what is seen, not the DOM.
        const orderedEntries = isMobileViewport()
          ? entries.sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
            )
          : entries;
        orderedEntries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
          delay += STAGGER_MS;
        });
      },
      { threshold: 0.1 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("reveal-pending");
        element.style.transitionDelay = "";
      });
    };
  }, [containerRef, desktop]);
}
