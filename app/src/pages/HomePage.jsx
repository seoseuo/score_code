import Artwork from "../components/Artwork";
import ProjectList from "../components/ProjectList";
import { projects, number } from "../data/content";

export default function HomePage({ goProject }) {
  return (
    <main className="home-stage">
      <h1 className="vertical-title">score&amp;code</h1>
      <div className="home-artworks">
        {projects.map((p, i) => (
          <button
            key={p.title}
            className={`home-art home-art-${i + 1}`}
            onClick={() => goProject(i)}
            aria-label={`View ${p.title}`}
          >
            <code>({number(i)})</code>
            <Artwork src={p.image} label={p.title} />
          </button>
        ))}
      </div>
      <ProjectList onSelect={goProject} />
    </main>
  );
}
