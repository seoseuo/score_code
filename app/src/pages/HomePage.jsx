import Artwork from "../components/Artwork";
import ProjectList from "../components/ProjectList";
import { projects, number } from "../data/content";

export default function HomePage({ goProject }) {
  return (
    <main className="home-stage">
      <h1 className="vertical-title">
        <span>score&amp;code</span>
        <img src="/assets/work/scoreandcode-wordmark-black.svg" alt="" aria-hidden="true" />
      </h1>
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
      <div className="home-contact">
        Talk to us.
        <br />
        <a href="mailto:scoreandcode@gmail.com">Email</a> / Instagram
      </div>
      <img className="home-corner-logo" src="/assets/work/logo.svg" alt="" aria-hidden="true" />
    </main>
  );
}
