import { useEffect, useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { projects, number } from "../data/content";

const WHEEL_ITEM_COUNT = 28;

export default function ArchivePage({
  current,
  selected,
  goProject,
  animate,
  setAnimate,
  changeProject,
}) {
  const rotation = useRef(0);
  const cards = useRef([]);
  const [hovered, setHovered] = useState(false);

  const rotate = (amount) => {
    rotation.current += amount;
    const mobile = window.innerWidth <= 800;
    cards.current.forEach((card, i) => {
      if (!card) return;
      const angle = (i * Math.PI * 2) / WHEEL_ITEM_COUNT + rotation.current;
      const depth = (Math.cos(angle) + 1) / 2;
      card.style.setProperty("--rotation", `${(angle * 180) / Math.PI}deg`);
      card.style.setProperty(
        "--inverse-rotation",
        `${(-angle * 180) / Math.PI}deg`,
      );
      if (mobile) {
        card.style.left = `${50 + Math.sin(angle) * 47}%`;
        card.style.top = `${50 + Math.cos(angle) * 39}%`;
        card.style.setProperty("--mobile-scale", 0.65 + depth * 0.35);
        card.style.zIndex = Math.round(depth * 100);
      }
    });
  };

  useEffect(() => {
    if (
      !animate ||
      hovered ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame;
    let previous;
    const tick = (time) => {
      if (previous !== undefined)
        rotate(
          (time - previous) * (window.innerWidth > 800 ? -0.00055 : 0.00012),
        );
      previous = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, hovered]);

  return (
    <main
      className="archive-stage"
      onWheel={(event) => {
        if (!animate) rotate(event.deltaY * 0.002);
      }}
    >
      <div className="archive-intro">
        <img
          className="archive-thumb"
          src="/assets/work/thumb.svg"
          alt=""
          aria-hidden="true"
        />
        <Artwork
          src={current.image}
          label={current.title}
          className="archive-mobile-thumb"
        />
        <code>
          {number(selected)} — {current.title}
        </code>
      </div>
      <div className="wheel">
        <div className="wheel-ring">
          {Array.from({ length: WHEEL_ITEM_COUNT }, (_, i) => {
            const angle =
              (i * Math.PI * 2) / WHEEL_ITEM_COUNT + rotation.current;
            const depth = (Math.cos(angle) + 1) / 2;
            return (
              <button
                key={i}
                ref={(element) => {
                  cards.current[i] = element;
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                  left: `${50 + Math.sin(angle) * 47}%`,
                  top: `${50 + Math.cos(angle) * 39}%`,
                  zIndex: Math.round(depth * 100),
                  "--mobile-scale": 0.65 + depth * 0.35,
                  "--rotation": `${(angle * 180) / Math.PI}deg`,
                  "--inverse-rotation": `${(-angle * 180) / Math.PI}deg`,
                }}
                onClick={() => goProject(i % projects.length)}
                aria-label={`Select ${projects[i % projects.length].title}`}
              >
                <Artwork
                  src={projects[i % projects.length].image}
                  label={projects[i % projects.length].title}
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="archive-bottom">
        <h1>{animate ? "Animate" : "Scroll"}</h1>
        <div>
          <button onClick={() => changeProject(-1)}>←</button>{" "}
          {number(selected)} / {number(projects.length - 1)}{" "}
          <button onClick={() => changeProject(1)}>→</button> &nbsp; Score &amp;
          Code — Archive / Playground
        </div>
      </div>
      <div className="archive-switch">
        <button
          className={!animate ? "active" : ""}
          onClick={() => setAnimate(false)}
        >
          <span className="archive-switch-dot" aria-hidden="true">
            ●
          </span>{" "}
          Scroll
        </button>
        <button
          className={animate ? "active" : ""}
          onClick={() => setAnimate(true)}
        >
          <span className="archive-switch-dot" aria-hidden="true">
            ●
          </span>{" "}
          Animate
        </button>
      </div>
    </main>
  );
}
