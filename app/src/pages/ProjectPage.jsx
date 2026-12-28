import { useRef } from "react";
import ProjectList from "../components/ProjectList";
import ProjectMedia, { groupRows } from "../components/ProjectMedia";
import ProjectSections from "../components/ProjectSections";
import { isLinked, projects } from "../data/content";
import { twoDigits } from "../data/format";
import { desktopProjectDetails } from "../data/projectDetails";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

// Next follows the work numbers. PC stops at the last one; mobile starts over.
function nextOf(project, desktop) {
  const linked = projects.filter(isLinked);
  return (
    linked[linked.indexOf(project) + 1] ?? (desktop ? undefined : linked[0])
  );
}

export default function ProjectPage({ current, selected, goProject, desktop }) {
  const pageRef = useRef(null);
  useRevealOnScroll(pageRef, desktop);

  // PC has its own layout; both viewports share the image index.
  const detail = desktop ? desktopProjectDetails[current.id] : undefined;
  const sections = desktopProjectDetails[current.id]?.sections;
  const nextProject = nextOf(current, desktop);
  const imageId = (n) => `project-${current.id}-image-${n}`;

  return (
    <main className="project-page" ref={pageRef}>
      <div className="project-description">
        {(detail?.paragraphs ?? current.paragraphs).map((paragraph) => (
          <p className="project-reveal" key={paragraph}>
            {paragraph}
          </p>
        ))}
        <div className="project-meta project-reveal">
          {current.title}
          <br />
          <strong>{detail?.type ?? current.type}</strong>
        </div>
        <img
          className="project-wordmark project-reveal"
          src="/assets/work/scoreandcode-wordmark-black-1.svg"
          alt=""
          aria-hidden="true"
        />
      </div>
      <article
        className="project-content"
        style={{ "--media-width": `${current.width}px` }}
      >
        <div className="project-title project-reveal">
          <code>({twoDigits(current.number)})</code>
          <h1>{current.title}</h1>
        </div>
        {groupRows(current.images.length, detail?.rows ?? current.rows).map(
          (columns) => (
            <ProjectMedia
              key={columns[0][0]}
              {...{ columns, detail, imageId }}
              images={current.images}
            />
          ),
        )}
        {nextProject && (
          <button
            className="next-project project-reveal"
            onClick={() => goProject(projects.indexOf(nextProject))}
          >
            <code>Next ({twoDigits(nextProject.number)})</code>
            <span>{nextProject.title} →</span>
          </button>
        )}
      </article>
      {sections ? (
        <ProjectSections {...{ sections, imageId, desktop }} />
      ) : (
        <ProjectList active={selected} onSelect={goProject} />
      )}
    </main>
  );
}
