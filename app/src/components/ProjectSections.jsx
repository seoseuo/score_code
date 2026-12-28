import { twoDigits } from "../data/format";
import { useActiveSection } from "../hooks/useActiveSection";
import ContactLinks from "./ContactLinks";

// The image index. Only PC highlights the entry being read.
export default function ProjectSections({ sections, imageId, desktop }) {
  const [active, jumpTo] = useActiveSection({
    sections,
    imageId,
    enabled: desktop,
  });
  return (
    <aside className="project-list project-sections">
      <nav aria-label="작품 이미지 목차">
        {sections.map(([image, title, type], position) => {
          const selected = desktop && image === active;
          return (
            <button
              key={image}
              type="button"
              className={selected ? "selected" : undefined}
              aria-current={selected ? "location" : undefined}
              aria-controls={imageId(image)}
              onClick={() => jumpTo(image)}
            >
              <span>
                {title}
                <small>{type}</small>
              </span>
              <code>({twoDigits(position + 1)})</code>
            </button>
          );
        })}
      </nav>
      {desktop && <ContactLinks className="project-contact" />}
    </aside>
  );
}
