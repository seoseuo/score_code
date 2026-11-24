import Artwork from "../components/Artwork";
import { projects, number } from "../data/content";

export default function WorkPage({
  filtered,
  selected,
  setSelected,
  current,
  changeProject,
  goProject,
  filter,
  setFilter,
}) {
  return (
    <main className="work-stage">
      <div className="stack" aria-label="Projects">
        {filtered.map((p, i) => (
          <button
            key={p.title}
            className="stack-card"
            style={{ "--index": i, "--count": filtered.length }}
            onClick={() => {
              setSelected(projects.indexOf(p));
              goProject(projects.indexOf(p));
            }}
          >
            <Artwork src={p.image} label={p.title} />
          </button>
        ))}
      </div>
      <div className="work-info">
        <code>
          ({number(selected)}) {current.title}
        </code>
        <h1>{current.title}</h1>
        <p>Score &amp; Code — {current.category.toUpperCase()}, 2026</p>
        <div className="work-controls">
          <button
            onClick={() => changeProject(-1)}
            aria-label="Previous project"
          >
            ▲
          </button>
          <button onClick={() => changeProject(1)} aria-label="Next project">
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
            onClick={() => setFilter(f)}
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
