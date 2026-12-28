import { INSTAGRAM_URL } from "../data/contact";

export default function AboutPage() {
  return (
    <main className="about-stage">
      <div className="about-video-frame">
        <picture>
          <source
            media="(max-width: 800px)"
            srcSet="/assets/about/ScoreAndCode_LiquidMetal_mobile_720_1.gif"
          />
          <img
            className="about-video"
            src="/assets/about/ScoreAndCode_LiquidMetal_16x9_wordmark.gif"
            alt="Score & Code 리퀴드 메탈 로고 애니메이션"
          />
        </picture>
      </div>
      <a
        className="about-contact"
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Instagram
      </a>
    </main>
  );
}
