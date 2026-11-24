import Artwork from "../components/Artwork";

export default function AboutPage() {
  return (
    <main className="about-stage">
      <Artwork
        src="/assets/about/visual.png"
        label="Score & Code"
        className="about-visual"
      />
      <div className="about-mark">
        <strong>S&amp;C.</strong>
        <span>
          graphic · bx · ai
          <br />
          design studio
          <br />
          <b>scoreandcode</b>
        </span>
      </div>
      <p>
        The world is filled with noise. Within it, we find a melody that
        matters.
        <br />
        흩어진 영감과 감각을 하나의 언어로, 사람들이 읽고 기억할 수 있는 코드로.
        <br />
        Designing the sound of beginnings.
      </p>
      <a href="mailto:scoreandcode@gmail.com">Email ↗</a>
    </main>
  );
}
