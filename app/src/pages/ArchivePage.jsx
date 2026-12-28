import { useEffect, useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { archiveCards, projects } from "../data/content";
import { twoDigits } from "../data/format";

const WHEEL_ITEM_COUNT = archiveCards.length;
const isMobileArchive = () =>
  window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;

// Perspective turns a card edge-on near 68°, not 90°, so mirroring there is
// invisible. 0.369 = ring radius / camera depth (.wheel in experience.css).
const faceDirection = (angle) => (Math.cos(angle) < 0.369 ? -1 : 1);

// The reference lifts the nearest print from its bottom edge.
function frontScale(angle) {
  const distance = Math.acos(Math.max(-1, Math.min(1, Math.cos(angle))));
  const weight = Math.max(0, 1 - distance / ((Math.PI * 2) / WHEEL_ITEM_COUNT));
  return 1 + 0.235 * weight * weight * (3 - 2 * weight);
}

export default function ArchivePage({
  current,
  goProject,
  animate,
  setAnimate,
  changeProject,
}) {
  const rotation = useRef(0);
  const cards = useRef([]);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const inertiaFrame = useRef(null);
  const wheelExpanded = useRef(false);
  const [hovered, setHovered] = useState(false);

  const rotate = (amount) => {
    rotation.current += amount;
    cards.current.forEach((card, i) => {
      if (!card) return;
      const angle = (i * Math.PI * 2) / WHEEL_ITEM_COUNT + rotation.current;
      card.style.setProperty("--rotation", `${(angle * 180) / Math.PI}deg`);
      card.style.setProperty(
        "--front-scale",
        isMobileArchive() || wheelExpanded.current ? frontScale(angle) : 1,
      );
      card.style.setProperty("--face-direction", faceDirection(angle));
    });
  };

  useEffect(() => {
    if (animate) cancelAnimationFrame(inertiaFrame.current);
    return () => cancelAnimationFrame(inertiaFrame.current);
  }, [animate]);

  const startInertia = (velocity) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let previous;
    const tick = (time) => {
      if (previous !== undefined) {
        const elapsed = Math.min(time - previous, 32);
        rotate(velocity * elapsed);
        velocity *= Math.exp(-elapsed / 325);
      }
      previous = time;
      if (Math.abs(velocity) > 0.00002)
        inertiaFrame.current = requestAnimationFrame(tick);
    };
    inertiaFrame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    // On mobile, the visible Animate / Scroll control determines playback.
    // Keep the existing desktop hover and reduced-motion behavior.
    const mobile = isMobileArchive();
    if (
      !animate ||
      (!mobile &&
        hovered &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches) ||
      (!mobile && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      return;
    let frame;
    let previous;
    const tick = (time) => {
      if (previous !== undefined)
        rotate(
          (mobile ? Math.min(time - previous, 64) : time - previous) * -0.00012,
        );
      previous = time;
      frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      previous = undefined;
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };
    resume();
    if (mobile) {
      document.addEventListener("visibilitychange", resume);
      window.addEventListener("pageshow", resume);
    }
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
    };
  }, [animate, hovered]);

  return (
    <main className="archive-stage">
      <div className="archive-intro">
        <a href="#home" aria-label="메인으로 이동">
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
        </a>
        <code>
          {twoDigits(current.number)} — {current.title}
        </code>
      </div>
      <div
        className={`wheel${!animate ? " wheel-draggable" : ""}`}
        onWheel={(event) => {
          if (isMobileArchive() || event.ctrlKey || !event.deltaY) return;
          wheelExpanded.current = event.deltaY < 0;
          rotate(0);
        }}
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (animate || (event.pointerType === "mouse" && event.button !== 0))
            return;
          cancelAnimationFrame(inertiaFrame.current);
          drag.current = {
            x: event.clientX,
            startX: event.clientX,
            moved: false,
            time: event.timeStamp,
            velocity: 0,
          };
          suppressClick.current = false;
          event.target.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const delta = event.clientX - drag.current.x;
          const elapsed = Math.max(event.timeStamp - drag.current.time, 1);
          if (Math.abs(event.clientX - drag.current.startX) > 4)
            drag.current.moved = true;
          if (drag.current.moved) {
            rotate(delta * 0.005);
            drag.current.velocity = (delta * 0.005) / elapsed;
          }
          drag.current.x = event.clientX;
          drag.current.time = event.timeStamp;
        }}
        onPointerUp={(event) => {
          if (drag.current) {
            suppressClick.current = drag.current.moved;
            if (
              drag.current.moved &&
              event.timeStamp - drag.current.time < 80
            ) {
              startInertia(
                Math.max(-0.015, Math.min(0.015, drag.current.velocity)),
              );
            }
          }
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <div className="wheel-ring">
          {archiveCards.map(({ project, src }, i) => {
            const angle =
              (i * Math.PI * 2) / WHEEL_ITEM_COUNT + rotation.current;
            return (
              <button
                key={i}
                ref={(element) => {
                  cards.current[i] = element;
                }}
                onPointerEnter={(event) => {
                  if (
                    !isMobileArchive() &&
                    event.pointerType === "mouse" &&
                    window.matchMedia("(hover: hover) and (pointer: fine)")
                      .matches
                  )
                    setHovered(true);
                }}
                onPointerLeave={() => setHovered(false)}
                style={{
                  "--face-direction": faceDirection(angle),
                  "--front-scale": isMobileArchive() ? frontScale(angle) : 1,
                  "--rotation": `${(angle * 180) / Math.PI}deg`,
                }}
                onClick={() => goProject(projects.indexOf(project))}
                aria-label={`Select ${project.title}`}
              >
                <Artwork src={src} label={project.title} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="archive-bottom">
        <h1>{animate ? "Animate" : "Scroll"}</h1>
        <div>
          <button onClick={() => changeProject(-1)}>←</button>{" "}
          {twoDigits(current.number)} / {twoDigits(projects.at(-1).number)}{" "}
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
          onClick={() => {
            setHovered(false);
            setAnimate(true);
          }}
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
