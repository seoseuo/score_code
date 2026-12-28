import { useEffect, useRef, useState } from "react";
import Artwork from "../components/Artwork";
import { goods } from "../data/content";
import { twoDigits } from "../data/format";

export default function MobileServicesPage({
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
  const [slidePhase, setSlidePhase] = useState("idle");
  const slideTimer = useRef(null);
  const suppressClick = useRef(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  useEffect(() => () => window.clearTimeout(slideTimer.current), []);
  const advance = (steps = 1) => {
    if (slidePhase !== "idle" || goods.length < 2) return;
    const nextPosition = position + steps;
    setPosition(nextPosition);
    setGood(((nextPosition % goods.length) + goods.length) % goods.length);
    setSlidePhase("moving");
    slideTimer.current = window.setTimeout(() => setSlidePhase("idle"), 500);
  };
  return (
    <main className="services-stage">
      <div
        className={`goods-row slide-${slidePhase}${dragging ? " is-dragging" : ""}`}
        style={{ "--drag-x": `${dragX}px` }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          if (slidePhase !== "idle") return;
          gesture.current = { x: event.clientX, y: event.clientY };
          setDragging(true);
          suppressClick.current = false;
          const target =
            event.target.closest(".good-card") || event.currentTarget;
          target.setPointerCapture(event.pointerId);
        }}
        onDragStart={(event) => event.preventDefault()}
        onPointerMove={(event) => {
          if (gesture.current) setDragX(event.clientX - gesture.current.x);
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
          setDragging(false);
          setDragX(0);
        }}
        onPointerCancel={() => {
          gesture.current = null;
          setDragging(false);
          setDragX(0);
        }}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {[-2, -1, 0, 1, 2].map((offset) => {
          const sequence = position + offset;
          const i =
            (((position + offset) % goods.length) + goods.length) %
            goods.length;
          const item = goods[i];
          return (
            <button
              key={sequence}
              data-offset={offset}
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
                  Math.abs(offset) >= 3 ? 0 : Math.abs(offset) === 2 ? 0.5 : 1,
              }}
              tabIndex={Math.abs(offset) > 1 ? -1 : 0}
              aria-hidden={Math.abs(offset) > 1 ? true : undefined}
              onClick={() => {
                if (offset === 0) setModal(true);
                else advance(offset);
              }}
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
