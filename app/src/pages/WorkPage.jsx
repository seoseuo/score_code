import { useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { projects } from "../data/content";
import { twoDigits } from "../data/format";
import { isMobileViewport } from "../hooks/useMobileViewport";

// The stack shows this many cards; the rest wait out of sight behind it.
const STACK_SLOTS = 8;
// Vertical drag distance that moves the stack by one card.
const DRAG_PX_PER_CARD = 65;
const CLICK_TOLERANCE_PX = 8;

const wrapIndex = (index, count) => ((index % count) + count) % count;

/**
 * Where card `i` of `count` sits while the stack is dragged by `offset` cards.
 * `exiting` runs 0 → 1 as the front card flies out.
 */
function dragPlacement(i, offset, count, mobile) {
  if (mobile) {
    const position = wrapIndex(i - offset + 1, count) - 1;
    const exiting = Math.max(0, -position);
    return { position, exiting, opacity: 1 - exiting };
  }
  // Between the back (count - 1) and the front: fade out one end, in the other.
  const raw = wrapIndex(i - offset, count);
  const wrap = Math.max(0, raw - (count - 1));
  return {
    position: wrap > 0.5 ? 0 : Math.min(raw, count - 1),
    exiting: wrap > 0.5 ? (1 - wrap) * 2 : 0,
    opacity: Math.abs(1 - 2 * wrap),
  };
}

export default function WorkPage({
  slides,
  selected,
  setSelected,
  goProject,
  filter,
  setFilter,
}) {
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [departing, setDeparting] = useState(null);
  const [dragOffset, setDragOffset] = useState(null);
  const categoryCounts = new Map([["ALL", slides.length]]);
  for (const { category } of slides) {
    categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
  }
  const active = slides[selected];
  const workItems =
    filter === "ALL"
      ? slides
      : slides.filter((slide) => slide.category === filter);
  const selectedPosition = Math.max(
    0,
    workItems.findIndex((project) => project === active),
  );
  const ordered = [
    ...workItems.slice(selectedPosition),
    ...workItems.slice(0, selectedPosition),
  ];
  const select = (project) => setSelected(slides.indexOf(project));
  const move = (direction) => {
    if (departing || workItems.length < 2) return;
    const index = wrapIndex(selectedPosition + direction, workItems.length);
    setDeparting({
      project: direction < 0 ? workItems[index] : active,
      direction,
    });
    select(workItems[index]);
  };
  // While dragging, the title already names the card that a release would pick.
  const previewPosition = wrapIndex(
    selectedPosition + Math.round(dragOffset ?? 0),
    workItems.length,
  );
  const preview = workItems[previewPosition];
  return (
    <main className="work-stage">
      <div
        className={`stack${departing?.direction < 0 ? " stack-reversing" : ""}`}
        aria-label="Projects"
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          const card = event.target.closest(".stack-card");
          if (event.button !== 0 || !card || departing) return;
          drag.current = { start: event.clientY };
          suppressClick.current = false;
          card.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current || workItems.length < 2) return;
          if (Math.abs(event.clientY - drag.current.start) > CLICK_TOLERANCE_PX)
            suppressClick.current = true;
          setDragOffset(
            (event.clientY - drag.current.start) / DRAG_PX_PER_CARD,
          );
        }}
        onPointerUp={() => {
          if (drag.current && dragOffset != null) select(preview);
          drag.current = null;
          setDragOffset(null);
        }}
        onPointerCancel={() => {
          drag.current = null;
          setDragOffset(null);
        }}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <code className="stack-label">
          ({twoDigits(preview.number)}) {preview.title}
        </code>
        {departing && (
          <div
            key={`${departing.project.image}:${departing.direction}`}
            className={`stack-card stack-departing${departing.direction < 0 ? " is-previous" : ""}`}
            style={{ "--index": 0 }}
            aria-hidden="true"
            onAnimationEnd={() => setDeparting(null)}
          >
            <Artwork
              src={departing.project.image}
              label={departing.project.title}
            />
          </div>
        )}
        {ordered.map((p, i) => {
          const count = workItems.length;
          const dragging = dragOffset != null;
          const { position, exiting, opacity } = dragging
            ? dragPlacement(i, dragOffset, count, isMobileViewport())
            : { position: i, exiting: 0, opacity: 1 };
          const className = [
            "stack-card",
            departing?.project === p && "stack-wrapped",
            position >= STACK_SLOTS && "stack-offstage",
            position === STACK_SLOTS && "stack-leaving",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              key={p.image}
              data-title={p.id}
              className={className}
              style={{
                "--index": Math.max(0, Math.min(position, STACK_SLOTS)),
                "--count": workItems.length,
                ...(dragging
                  ? {
                      transition: "none",
                      zIndex: exiting
                        ? count + 1
                        : count - Math.floor(position),
                      opacity:
                        opacity *
                        Math.max(0, Math.min(1, STACK_SLOTS - position)),
                      filter: `blur(${exiting * 8}px)`,
                      translate: `${-exiting * 115}% ${exiting * 25}%`,
                    }
                  : {}),
              }}
              onClick={() => {
                if (p !== active && !departing) {
                  setDeparting({ project: active, direction: 1 });
                  select(p);
                }
              }}
            >
              <Artwork src={p.image} label={p.title} />
            </button>
          );
        })}
      </div>
      <div className="work-info">
        <h1>{preview.title}</h1>
        <p>Score &amp; Code — {preview.category}</p>
        <div className="work-controls">
          <button onClick={() => move(-1)} aria-label="Previous project">
            ▲
          </button>
          <button onClick={() => move(1)} aria-label="Next project">
            ▼
          </button>
          <button
            onClick={() =>
              goProject(
                projects.findIndex((project) => project.id === preview.id),
              )
            }
          >
            VIEW PROJECT →
          </button>
        </div>
      </div>
      <div className="filters" aria-label="Filter projects">
        {Array.from(categoryCounts, ([category, count]) => (
          <button
            key={category}
            className={filter === category ? "active" : ""}
            onClick={() => {
              drag.current = null;
              setDragOffset(null);
              setDeparting(null);
              setFilter(category);
              setSelected(
                slides.findIndex(
                  (project) =>
                    category === "ALL" || project.category === category,
                ),
              );
            }}
          >
            {category} {twoDigits(count)}
          </button>
        ))}
      </div>
    </main>
  );
}
