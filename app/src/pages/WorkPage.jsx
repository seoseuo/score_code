import { useState } from "react";
import Artwork from "../components/Artwork";
import { projects, number } from "../data/content";

export default function WorkPage({
  filtered,
  selected,
  setSelected,
  current,
  goProject,
  filter,
  setFilter,
}) {
  const [departing, setDeparting] = useState(null);
  const selectedPosition = Math.max(
    0,
    filtered.findIndex((project) => project === current),
  );
  const ordered = [
    ...filtered.slice(selectedPosition),
    ...filtered.slice(0, selectedPosition),
  ];
  const move = (direction) => {
    if (departing || filtered.length < 2) return;
    const index =
      (selectedPosition + direction + filtered.length) % filtered.length;
    setDeparting({ project: current, direction });
    setSelected(projects.indexOf(filtered[index]));
  };
  return (
    <main className="work-stage">
      <div className="stack" aria-label="Projects">
        <code className="stack-label">
          ({number(selected)}) {current.title}
        </code>
        {departing && (
          <div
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
              if (p !== current && !departing) {
                setDeparting({ project: current, direction: 1 });
                setSelected(projects.indexOf(p));
              }
            }}
          >
            <Artwork src={p.image} label={p.title} />
          </button>
        ))}
      </div>
      <div className="work-info">
        <h1>{current.title}</h1>
        <p>Score &amp; Code — {current.category.toUpperCase()}, 2026</p>
        <div className="work-controls">
          <button onClick={() => move(-1)} aria-label="Previous project">
            ▲
          </button>
          <button onClick={() => move(1)} aria-label="Next project">
            ▼
          </button>
          <button onClick={() => goProject(selected)}>VIEW PROJECT →</button>
        </div>
      </div>
      <div className="filters" aria-label="Filter projects">
        {["All", "Branding", "Graphic", "Content", "Motion", "Web"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => {
              setFilter(f);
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
                ? projects.length
                : projects.filter((p) => p.category === f).length,
            ).padStart(2, "0")}
          </button>
        ))}
      </div>
    </main>
  );
}
