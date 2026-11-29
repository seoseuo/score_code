import { useEffect, useRef, useState } from "react";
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
  const stage = useRef(null);
  const moveRef = useRef(null);
  const wheelDelta = useRef(0);
  const lastWheel = useRef(0);
  const suppressClick = useRef(false);
  const [departing, setDeparting] = useState(null);
  const [pending, setPending] = useState(null);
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
  moveRef.current = move;
  useEffect(() => {
    const element = stage.current;
    const onWheel = (event) => {
      if (window.innerWidth <= 800 || event.ctrlKey) return;
      event.preventDefault();
      if (Date.now() - lastWheel.current < 1100) return;
      wheelDelta.current += event.deltaY;
      if (Math.abs(wheelDelta.current) < 35) return;
      moveRef.current(Math.sign(wheelDelta.current));
      wheelDelta.current = 0;
      lastWheel.current = Date.now();
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);
  return (
    <main className="work-stage" ref={stage}>
      <div className={`stack${departing?.direction < 0 ? " stack-reversing" : ""}`} aria-label="Projects"
        onPointerDown={(event) => {
          if (window.innerWidth > 800 || event.button !== 0) return;
          drag.current = { y: event.clientY, start: event.clientY, index: selectedPosition };
          suppressClick.current = false;
          event.target.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current || departing || workItems.length < 2) return;
          if (Math.abs(event.clientY - drag.current.start) > 8) suppressClick.current = true;
          const steps = Math.trunc((event.clientY - drag.current.y) / 65);
          if (!steps) return;
          drag.current.y = event.clientY;
          move(Math.sign(steps));
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.stopPropagation(); suppressClick.current = false; }
        }}
      >
        <code className="stack-label">
          (
          {number(
            pending
              ? projects.length + pendingProjects.indexOf(pending)
              : selected,
          )}
          ) {active.title}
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
        {ordered.map((p, i) => (
          <button
            key={p.title}
            className={`stack-card ${departing?.project === p ? "stack-wrapped" : ""}`}
            style={{ "--index": i, "--count": filtered.length }}
            onClick={() => {
              if (p !== active && !departing) {
                setDeparting({ project: active, direction: 1 });
                select(p);
              }
            }}
          >
            <Artwork src={p.image} label={p.title} />
          </button>
        ))}
      </div>
      <div className="work-info">
        <h1>{active.title}</h1>
        <p>Score &amp; Code — {active.category.toUpperCase()}, 2026</p>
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
