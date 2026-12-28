import { projects } from "../data/content";
import { twoDigits } from "../data/format";

// Items are works, or home artworks that point at a work and set their own slot.
export default function ProjectList({ active, onSelect, items = projects }) {
  return (
    <aside className="project-list">
      {items.map((item) => {
        const index = projects.indexOf(item.project ?? item);
        return (
          <button
            className={active === index ? "selected" : ""}
            key={item.title}
            onClick={() => onSelect(index)}
          >
            <span>
              {item.title}
              <small>{item.type}</small>
            </span>
            <code>({twoDigits(item.slot ?? item.number)})</code>
          </button>
        );
      })}
    </aside>
  );
}
