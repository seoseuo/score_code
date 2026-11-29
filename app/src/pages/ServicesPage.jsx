import { useEffect, useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { goods, number } from "../data/content";

export default function ServicesPage({
  good,
  setGood,
  modal,
  setModal,
  color,
  setColor,
  setBag,
}) {
  const [position, setPosition] = useState(good);
  const gesture = useRef(null);
  const lastWheel = useRef(0);
  const [slidePhase, setSlidePhase] = useState("idle");
  const [slideDirection, setSlideDirection] = useState(1);
  const slideTimer = useRef(null);
  const suppressClick = useRef(false);
  useEffect(() => () => window.clearTimeout(slideTimer.current), []);
  const advance = (steps = 1) => {
    if (slidePhase !== "idle") return;
    const nextPosition = Math.max(0, Math.min(goods.length - 1, position + steps));
    if (nextPosition === position) return;
    steps = nextPosition - position;
    setSlideDirection(Math.sign(steps));
    setPosition((value) => value + steps);
    setGood((value) => (value + steps + goods.length) % goods.length);
    setSlidePhase("moving");
    slideTimer.current = window.setTimeout(() => setSlidePhase("idle"), 500);
  };
  return (
    <main className="services-stage">
      <div className={`goods-row slide-${slidePhase} ${slideDirection > 0 ? "slide-forward" : "slide-backward"}`}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          gesture.current = { x: event.clientX, y: event.clientY };
          suppressClick.current = false;
          event.target.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          if (!gesture.current) return;
          const dx = event.clientX - gesture.current.x;
          const dy = event.clientY - gesture.current.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            suppressClick.current = true;
            advance(dx < 0 ? 1 : -1);
          }
          gesture.current = null;
        }}
        onPointerCancel={() => { gesture.current = null; }}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; }
        }}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) < 25 || Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
          const now = Date.now();
          if (now - lastWheel.current < 600) return;
          lastWheel.current = now;
          advance(event.deltaX > 0 ? 1 : -1);
        }}
      >
        {goods.map((item, sequence) => {
          const offset = sequence - position;
          const i = sequence;
          return (
          <button
            key={sequence}
            data-offset={offset}
            className={`good-card ${offset === 0 ? "current" : ""}`}
            style={{
              "--offset": offset,
              "--display-offset": Math.sign(offset) * (Math.abs(offset) > 1 ? 1 + (Math.abs(offset) - 1) * 0.6 : Math.abs(offset)),
              "--preview-scale": Math.abs(offset) === 0 ? 1 : Math.abs(offset) === 1 ? 0.5 : 0.35,
              "--preview-opacity": Math.abs(offset) >= 3 ? 0 : Math.abs(offset) === 2 ? 0.5 : 1,
            }}
            tabIndex={offset !== 0 ? -1 : 0}
            aria-hidden={offset !== 0 ? true : undefined}
            onClick={() => { if (offset === 0) setModal(true); }}
          >
            <Artwork src={item.image} label={item.title} />
            <span>
              <code>({number(i)})</code>
              <br />
              {item.title} — {item.ko}
            </span>
          </button>
        ); })}
      </div>
      <div className="goods-label">
        <h1>{goods[good].title}</h1>
        <p>{goods[good].ko} — ₩ [가격]</p>
      </div>
      <div className="shelf" aria-hidden="true" />
      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(false)}>
          <section
            className="goods-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="goods-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setModal(false)}
              aria-label="Close"
            >
              ×
            </button>
            <Artwork src={goods[good].image} label={goods[good].title} />
            <div>
              <code>
                ({number(good)}) {goods[good].ko}
              </code>
              <h2 id="goods-title">{goods[good].title}</h2>
              <strong>₩ [가격]</strong>
              <p>
                점에서 시작되는 하루의 첫 소리. 플레어 스테이브 심볼을 새긴
                Score &amp; Code 오리지널 보틀.
              </p>
              <div className="colors">
                {["Silver", "Black"].map((c) => (
                  <button
                    key={c}
                    className={color === c ? "active" : ""}
                    onClick={() => setColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <p className="spec">
                용량　 　　 　　 　　 　　 소재
                <br />
                [ml]　 　　 　　 　　 　　 [소재]
              </p>
              <div className="modal-actions">
                <button
                  onClick={() => {
                    setBag((b) => b + 1);
                    setModal(false);
                  }}
                >
                  문의함에 담기
                </button>
                <a href="mailto:scoreandcode@gmail.com?subject=Score%20%26%20Code%20Goods">
                  이메일 문의
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
