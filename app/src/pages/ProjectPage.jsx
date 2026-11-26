import Artwork from "../components/Artwork";
import ProjectList from "../components/ProjectList";
import { projects, number } from "../data/content";

export default function ProjectPage({ current, selected, goProject }) {
  return (
    <main className="project-page">
      <div className="project-description">
        {selected === 0 ? (
          <>
            <p>
              Score &amp; Code의 첫 번째 심볼. 디자이너로서의 이름
              ‘선율(melody)’에서 출발해, 소음으로 가득한 세상 속에서 하나의 점이
              다섯 줄의 오선으로 퍼져 나가는 순간을 그렸습니다.
            </p>
            <p>
              우주가 점 하나에서 시작되듯, 모든 브랜드도 하나의 점에서
              시작된다는 생각을 담았습니다. 오선은 소리의 질서를, 세로 틈과
              블록은 그 소리가 코드로 기록되는 지점을 뜻합니다.
            </p>
            <p>
              심볼과 영문 워드마크(scoreandcode)는 서로 이어지고 파생되며, 이후
              포스터 · 피드 · 모션으로 확장됩니다.
            </p>
            <p>
              Score &amp; Code, 2026.
              <br />
              Logo. Identity. Grid. Motion.
            </p>
          </>
        ) : (
          <p>
            Score &amp; Code, 2026.
            <br />
            {current.type}.
          </p>
        )}
        <img
          className="project-wordmark"
          src="/assets/work/scoreandcode-wordmark-black-1.svg"
          alt=""
          aria-hidden="true"
        />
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
