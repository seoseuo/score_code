// 인스타그램 계정이 정해지면 이곳에 프로필 URL을 입력합니다.
const INSTAGRAM_URL = "";

export default function AboutPage() {
  const video = (
    <div className="about-video-frame">
      <video
        className="about-video"
        src="/assets/about/ScoreAndCode_LiquidMetal_16x9_wordmark.mp4"
        aria-label="Score & Code 리퀴드 메탈 로고 애니메이션"
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  );

  return (
    <main className="about-stage">
      {INSTAGRAM_URL ? (
        <a
          className="about-video-link"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Score & Code 인스타그램 열기"
        >
          {video}
        </a>
      ) : (
        video
      )}
      <p>
        The world is filled with noise. Within it, we find a melody that
        matters.
        <br />
        흩어진 영감과 감각을 하나의 언어로, 사람들이 읽고 기억할 수 있는 코드로.
        <br />
        Designing the sound of beginnings.
      </p>
      {INSTAGRAM_URL ? (
        <a
          className="about-contact"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
      ) : (
        <span className="about-contact">Instagram</span>
      )}
    </main>
  );
}
