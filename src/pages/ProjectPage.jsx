import Artwork from "../components/Artwork";
import ProjectList from "../components/ProjectList";
import { projects, number } from "../data/content";

export default function ProjectPage({ current, selected, goProject }) {
  return (
    <main className="project-page">
      <div className="project-description">
        <p>
          Score &amp; Code의 작업은 하나의 점에서 시작됩니다. 서로 다른 생각과
          감각을 연결해 새로운 이야기를 만듭니다.
        </p>
        <p>
          아이디어가 형태가 되고, 하나의 경험으로 이어지는 과정을 기록합니다.
        </p>
        <p>
          Score &amp; Code, 2026.
          <br />
          {current.type}.
        </p>
      </div>
      <article className="project-content">
        <div className="project-title">
          <code>({number(selected)})</code>
          <h1>{current.title}</h1>
        </div>
        {[1, 2, 3, 4, 5].map((n) => (
          <figure key={n}>
            <Artwork
              src={`/assets/projects/${number(selected)}/${number(n - 1)}.jpg`}
              label={`${current.title} — ${number(n - 1)}`}
            />
            <figcaption>
              {number(n - 1)} — {current.title}
            </figcaption>
          </figure>
        ))}
        <button
          className="next-project"
          onClick={() => goProject((selected + 1) % projects.length)}
        >
          <code>Next ({number((selected + 1) % projects.length)})</code>
          <span>{projects[(selected + 1) % projects.length].title} →</span>
        </button>
      </article>
      <ProjectList active={selected} onSelect={goProject} />
    </main>
  );
}
