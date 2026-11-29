import { useEffect, useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { goods, number } from "../data/content";

export default function DesktopServicesPage({
  good,
  setGood,
  modal,
  setModal,
  color,
  setColor,
  setBag,
}) {
  const [position, setPosition] = useState(good);
  const stage = useRef(null);
  const lastWheel = useRef(0);
  const wheelDelta = useRef(0);
  const advance = (steps = 1) => {
    const next = Math.max(0, position + steps);
    setPosition(next);
    setGood(next % goods.length);
  };
  const advanceRef = useRef(advance);
  advanceRef.current = advance;
  useEffect(() => {
    const element = stage.current;
    const onWheel = (event) => {
      if (modal || event.ctrlKey) return;
      event.preventDefault();
      if (Date.now() - lastWheel.current < 550) return;
      wheelDelta.current += Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (Math.abs(wheelDelta.current) < 35) return;
      advanceRef.current(Math.sign(wheelDelta.current));
      wheelDelta.current = 0;
      lastWheel.current = Date.now();
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [modal]);
  return (
    <main className="services-stage" ref={stage}>
      <div className="goods-row">
        {Array.from({ length: 7 }, (_, slot) => position + slot - 3).filter((sequence) => sequence >= 0).map((sequence) => {
          const offset = sequence - position;
          const i = ((sequence % goods.length) + goods.length) % goods.length;
          const item = goods[i];
          return (
          <button
            key={sequence}
            className={`good-card ${offset === 0 ? "current" : ""}`}
            style={{
              "--offset": offset,
              "--display-offset": Math.sign(offset) * (Math.abs(offset) > 1 ? 1 + (Math.abs(offset) - 1) * 0.6 : Math.abs(offset)),
              "--preview-scale": Math.abs(offset) === 0 ? 1 : Math.abs(offset) === 1 ? 0.5 : 0.35,
              "--preview-opacity": Math.abs(offset) >= 3 ? 0 : Math.abs(offset) === 2 ? 0.5 : 1,
            }}
            tabIndex={Math.abs(offset) >= 3 ? -1 : 0}
            aria-hidden={Math.abs(offset) >= 3 ? true : undefined}
            onClick={() => (offset === 0 ? setModal(true) : advance(offset))}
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
        <div className="goods-navigation">
          <button
            onClick={() => advance()}
            aria-label="다음 제품"
          >
            →
          </button>
        </div>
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
