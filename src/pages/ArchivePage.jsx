import { useEffect, useState } from "react";
import Artwork from "../components/Artwork";
import { projects, number } from "../data/content";

const WHEEL_ITEM_COUNT = 28;

export default function ArchivePage({
  current,
  selected,
  setSelected,
  animate,
  setAnimate,
  changeProject,
}) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (
      !animate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame;
    let previous;
    const tick = (time) => {
      if (previous !== undefined)
        setRotation((angle) => angle + (time - previous) * 0.00012);
      previous = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  return (
    <main
      className="archive-stage"
      onWheel={(event) => {
        if (!animate) setRotation((angle) => angle + event.deltaY * 0.002);
      }}
    >
      <div className="archive-intro">
        <Artwork src={current.image} label={current.title} />
        <code>
          {number(selected)} — {current.title}
        </code>
      </div>
      <div className="wheel">
        {Array.from({ length: WHEEL_ITEM_COUNT }, (_, i) => {
          const angle = (i * Math.PI * 2) / WHEEL_ITEM_COUNT + rotation;
          const depth = (Math.cos(angle) + 1) / 2;
          return (
            <button
              key={i}
              style={{
                left: `${50 + Math.sin(angle) * 47}%`,
                top: `${50 + Math.cos(angle) * 39}%`,
                zIndex: Math.round(depth * 100),
                transform: `translate(-50%, -50%) scale(${0.65 + depth * 0.35}) rotateY(${(angle * 180) / Math.PI + 180}deg)`,
              }}
              onClick={() => setSelected(i % projects.length)}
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
          ● Scroll
        </button>
        <button
          className={animate ? "active" : ""}
          onClick={() => setAnimate(true)}
        >
          ● Animate
        </button>
      </div>
    </main>
  );
}
