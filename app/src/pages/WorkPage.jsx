import { useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { projects, number } from "../data/content";

const pendingProjects = [
  {
    title: "Project 07",
    type: "Coming soon",
    category: "Coming soon",
    image: "/assets/work/project-07.jpg",
  },
  {
    title: "Project 08",
    type: "Coming soon",
    category: "Coming soon",
    image: "/assets/work/project-08.jpg",
  },
];

export default function WorkPage({
  filtered,
  selected,
  setSelected,
  current,
  goProject,
  filter,
  setFilter,
}) {
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [departing, setDeparting] = useState(null);
  const [pending, setPending] = useState(null);
  const [dragOffset, setDragOffset] = useState(null);
  const active = pending || current;
  const workItems =
    filter === "All" ? [...filtered, ...pendingProjects] : filtered;
  const selectedPosition = Math.max(
    0,
    workItems.findIndex((project) => project === active),
  );
  const ordered = [
    ...workItems.slice(selectedPosition),
    ...workItems.slice(0, selectedPosition),
  ];
  const select = (project) => {
    const index = projects.indexOf(project);
    if (index < 0) setPending(project);
    else {
      setPending(null);
      setSelected(index);
    }
  };
  const move = (direction) => {
    if (departing || workItems.length < 2) return;
    const index =
      (selectedPosition + direction + workItems.length) % workItems.length;
    setDeparting({ project: direction < 0 ? workItems[index] : active, direction });
    select(workItems[index]);
  };
  const previewPosition = ((selectedPosition + Math.round(dragOffset || 0)) % workItems.length + workItems.length) % workItems.length;
  const preview = workItems[previewPosition];
  const previewNumber = projects.indexOf(preview) >= 0 ? projects.indexOf(preview) : projects.length + pendingProjects.indexOf(preview);
  return (
    <main className="work-stage">
      <div className={`stack${departing?.direction < 0 ? " stack-reversing" : ""}`} aria-label="Projects"
        onPointerDown={(event) => {
          const card = event.target.closest('.stack-card');
          if (event.button !== 0 || !card || departing) return;
          drag.current = { start: event.clientY, y: event.clientY };
          suppressClick.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current || workItems.length < 2) return;
          if (Math.abs(event.clientY - drag.current.start) > 8) suppressClick.current = true;
          setDragOffset((event.clientY - drag.current.start) / 65);
        }}
        onPointerUp={() => {
          if (drag.current && dragOffset != null) {
            const index = ((selectedPosition + Math.round(dragOffset)) % workItems.length + workItems.length) % workItems.length;
            select(workItems[index]);
          }
          drag.current = null; setDragOffset(null);
        }}
        onPointerCancel={() => { drag.current = null; setDragOffset(null); }}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.stopPropagation(); suppressClick.current = false; }
        }}
      >
        <code className="stack-label">
          (
          {number(previewNumber)}
          ) {preview.title}
        </code>
        {departing && (
            <div
            key={departing.project.title + departing.direction}
            className={`stack-card stack-departing ${departing.direction < 0 ? "is-previous" : ""}`}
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
          const position = dragOffset == null ? i : (((i - dragOffset + 1) % workItems.length + workItems.length) % workItems.length) - 1;
          const exiting = Math.max(0, -position);
          return (
          <button
            key={p.title}
            data-title={p.title}
            className={`stack-card ${departing?.project === p ? "stack-wrapped" : ""}`}
            style={{ "--index": Math.max(0, position), "--count": filtered.length, ...(dragOffset != null ? { transition: "none", zIndex: workItems.length - Math.floor(position), opacity: 1 - exiting, filter: `blur(${exiting * 8}px)`, translate: `${-exiting * 115}% ${exiting * 25}%` } : {}) }}
            onClick={() => {
              if (p !== active && !departing) {
                setDeparting({ project: active, direction: 1 });
                select(p);
              }
            }}
          >
            <Artwork src={p.image} label={p.title} />
          </button>
        ); })}
      </div>
      <div className="work-info">
        <h1>{preview.title}</h1>
        <p>Score &amp; Code — {preview.category.toUpperCase()}, 2026</p>
        <div className="work-controls">
          <button onClick={() => move(-1)} aria-label="Previous project">
            ▲
          </button>
          <button onClick={() => move(1)} aria-label="Next project">
            ▼
          </button>
          <button disabled={!!pending} onClick={() => goProject(selected)}>
            {pending ? "COMING SOON" : "VIEW PROJECT →"}
          </button>
        </div>
      </div>
      <div className="filters" aria-label="Filter projects">
        {["All", "Branding", "Graphic", "Content", "Motion", "Web"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => {
              setFilter(f);
              setPending(null);
              const first =
                f === "All"
                  ? projects[0]
                  : projects.find((project) => project.category === f);
              setSelected(projects.indexOf(first));
            }}
          >
            {f.toUpperCase()}{" "}
            {String(
              f === "All"
                ? projects.length + pendingProjects.length
                : projects.filter((p) => p.category === f).length,
            ).padStart(2, "0")}
          </button>
        ))}
      </div>
    </main>
  );
}
