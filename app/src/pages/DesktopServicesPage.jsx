import { useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { goods } from "../data/content";
import { twoDigits } from "../data/format";

export default function DesktopServicesPage({
  good,
  setGood,
  modal,
  setModal,
  color,
  setColor,
  addToBag,
}) {
  const [position, setPosition] = useState(good);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const advance = (steps = 1) => {
    const next = Math.max(0, position + steps);
    setPosition(next);
    setGood(next % goods.length);
  };
  return (
    <main className="services-stage">
      <div
        className={`goods-row${dragging ? " is-dragging" : ""}`}
        style={{ "--drag-x": `${dragX}px` }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          gesture.current = event.clientX;
          setDragging(true);
          suppressClick.current = false;
          event.target.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (gesture.current == null) return;
          const dx = event.clientX - gesture.current;
          if (Math.abs(dx) > 8) suppressClick.current = true;
          setDragX(dx);
        }}
        onPointerUp={(event) => {
          if (
            gesture.current != null &&
            Math.abs(event.clientX - gesture.current) > 40
          )
            advance(event.clientX < gesture.current ? 1 : -1);
          gesture.current = null;
          setDragging(false);
          setDragX(0);
        }}
        onPointerCancel={() => {
          gesture.current = null;
          setDragging(false);
          setDragX(0);
        }}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {Array.from({ length: 7 }, (_, slot) => position + slot - 3)
          .filter((sequence) => sequence >= 0)
          .map((sequence) => {
            const offset = sequence - position;
            const i = ((sequence % goods.length) + goods.length) % goods.length;
            const item = goods[i];
            return (
              <button
                key={sequence}
                className={`good-card ${offset === 0 ? "current" : ""}`}
                style={{
                  "--offset": offset,
                  "--display-offset":
                    Math.sign(offset) *
                    (Math.abs(offset) > 1
                      ? 1 + (Math.abs(offset) - 1) * 0.6
                      : Math.abs(offset)),
                  "--preview-scale":
                    Math.abs(offset) === 0
                      ? 1
                      : Math.abs(offset) === 1
                        ? 0.5
                        : 0.35,
                  "--preview-opacity":
                    Math.abs(offset) >= 3
                      ? 0
                      : Math.abs(offset) === 2
                        ? 0.5
                        : 1,
                }}
                tabIndex={Math.abs(offset) >= 3 ? -1 : 0}
                aria-hidden={Math.abs(offset) >= 3 ? true : undefined}
                onClick={() =>
                  offset === 0 ? setModal(true) : advance(offset)
                }
              >
                <Artwork src={item.image} label={item.title} />
                <span>
                  <code>({twoDigits(i + 1)})</code>
                  <br />
                  {item.title} — {item.ko}
                </span>
              </button>
            );
          })}
      </div>
      <div className="goods-label">
        <h1>{goods[good].title}</h1>
        <p>{goods[good].ko} — ₩ [가격]</p>
        <div className="goods-navigation">
          <button onClick={() => advance()} aria-label="다음 제품">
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
                ({twoDigits(good + 1)}) {goods[good].ko}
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
                    addToBag(goods[good].id, color);
                    setModal(false);
                  }}
                >
                  문의함에 담기
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
