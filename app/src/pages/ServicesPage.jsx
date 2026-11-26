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
  return (
    <main className="services-stage">
      <div className="goods-row">
        {goods.map((item, i) => (
          <button
            key={item.title}
            className={`good-card ${good === i ? "current" : ""}`}
            style={{
              "--offset": i - good,
              "--desktop-offset":
                ((i - good + goods.length + 1) % goods.length) - 1,
            }}
            onClick={() => (good === i ? setModal(true) : setGood(i))}
          >
            <Artwork src={item.image} label={item.title} />
            <span>
              <code>({number(i)})</code>
              <br />
              {item.title} — {item.ko}
            </span>
          </button>
        ))}
      </div>
      <div className="goods-label">
        <h1>{goods[good].title}</h1>
        <p>{goods[good].ko} — ₩ [가격]</p>
        <div className="goods-navigation">
          <button
            onClick={() => setGood((good + goods.length - 1) % goods.length)}
            aria-label="이전 제품"
          >
            ←
          </button>
          <button
            onClick={() => setGood((good + 1) % goods.length)}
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
