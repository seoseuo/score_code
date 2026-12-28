import { useEffect, useRef, useState } from "react";

// A clicked entry stays selected until the reader scrolls this far from it.
const CLICK_HOLD_PX = 80;

// The section being read: the last one that has passed the reading line, 35% down
// the viewport. Near the page end the line slides down so later ones get a turn.
function readingSection(figures) {
  const rects = figures.map((figure) => figure.getBoundingClientRect());
  const starts = rects.map((rect) => rect.top);
  // Sections placed side by side take turns over their shared height.
  for (let first = 0; first < rects.length;) {
    let end = first + 1;
    while (end < rects.length && rects[end].top < rects[first].bottom - 1)
      end++;
    const height =
      Math.max(...rects.slice(first, end).map((rect) => rect.bottom)) -
      rects[first].top;
    for (let i = first; i < end; i++)
      starts[i] = rects[first].top + (height * (i - first)) / (end - first);
    first = end;
  }
  const remaining =
    document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
  const line =
    window.innerHeight - Math.min(remaining, window.innerHeight * 0.65);
  return Math.max(
    0,
    starts.findLastIndex((start) => start <= line),
  );
}

/**
 * Tracks which image index entry is current.
 * @param sections entries whose first item is an image number
 * @param imageId turns an image number into its element id
 * @param enabled follow the scroll position (PC only)
 * @returns the current image number, and a function that jumps to one
 */
export function useActiveSection({ sections, imageId, enabled }) {
  const [active, setActive] = useState(1);
  const clickedAt = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const figures = sections.map(([image]) =>
      document.getElementById(imageId(image)),
    );
    let frame;
    const update = () => {
      frame = undefined;
      if (clickedAt.current !== null) {
        if (Math.abs(window.scrollY - clickedAt.current) < CLICK_HOLD_PX)
          return;
        clickedAt.current = null;
      }
      setActive(sections[readingSection(figures)][0]);
    };
    const schedule = () => {
      frame ??= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // imageId depends only on the project, and each project has its own sections.
  }, [sections, enabled]);

  const jumpTo = (image) => {
    document.getElementById(imageId(image)).scrollIntoView({ block: "start" });
    clickedAt.current = window.scrollY;
    setActive(image);
  };

  return [active, jumpTo];
}
