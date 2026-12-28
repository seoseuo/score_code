import Artwork from "../components/Artwork";
import ContactLinks from "../components/ContactLinks";
import ProjectList from "../components/ProjectList";
import { INSTAGRAM_URL } from "../data/contact";
import { homeArtworks, projects } from "../data/content";
import { twoDigits } from "../data/format";

export default function HomePage({ goProject }) {
  return (
    <main className="home-stage">
      <h1 className="vertical-title">
        <span>score&amp;code</span>
        <img
          src="/assets/work/scoreandcode-wordmark-black.svg"
          alt=""
          aria-hidden="true"
        />
      </h1>
      <div className="home-artworks">
        {homeArtworks.map(({ project, src, slot, title }) => {
          const index = projects.indexOf(project);
          return (
            <button
              key={project.id}
              className={`home-art home-art-${slot}`}
              onClick={() => goProject(index)}
              aria-label={`View ${title}`}
            >
              <code>({twoDigits(slot)})</code>
              <Artwork src={src} label={title} />
            </button>
          );
        })}
      </div>
      <ProjectList items={homeArtworks} onSelect={goProject} />
      <ContactLinks className="home-contact" />
      <a
        className="home-corner-logo"
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Score & Code Instagram 열기"
      >
        <img src="/assets/work/logo.svg" alt="" />
      </a>
    </main>
  );
}
