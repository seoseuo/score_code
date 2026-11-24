import { projects, number } from "../data/content";

export default function ProjectList({ active, onSelect }) {
  return (
    <aside className="project-list">
      {projects.map((p, i) => (
        <button
          className={active === i ? "selected" : ""}
          key={p.title}
          onClick={() => onSelect(i)}
        >
          <span>
            {p.title}
            <small>{p.type}</small>
          </span>
          <code>({number(i)})</code>
        </button>
      ))}
    </aside>
  );
}
