import Artwork from "../components/Artwork";
import { goods } from "../data/content";
import { twoDigits } from "../data/format";

export default function BagPage({ items, setItems }) {
  const validItems = items.filter((item) =>
    goods.some((good) => good.id === item.id),
  );
  const quantity = validItems.reduce((sum, item) => sum + item.quantity, 0);
  const change = (id, color, amount) =>
    setItems((current) =>
      current
        .map((item) =>
          item.id === id && item.color === color
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  const remove = (id, color) =>
    setItems((current) =>
      current.filter((item) => item.id !== id || item.color !== color),
    );

  return (
    <main className="bag-page">
      <div className="bag-heading">
        <div>
          <code>YOUR SELECTION / {twoDigits(quantity)}</code>
          <h1>
            Bag<span>.</span>
          </h1>
        </div>
        <p>
          Objects designed by Yool,
          <br />
          note by note.
        </p>
      </div>
      {validItems.length === 0 ? (
        <div className="bag-empty">
          <p>아직 담긴 상품이 없습니다.</p>
          <a href="#services">상품 둘러보기 ↗</a>
        </div>
      ) : (
        <div className="bag-layout">
          <div className="bag-list">
            {validItems.map((item) => {
              const product = goods.find((good) => good.id === item.id);
              return (
                <article className="bag-item" key={`${item.id}-${item.color}`}>
                  <div className="bag-item-image">
                    <Artwork src={product.image} label={product.title} />
                  </div>
                  <div className="bag-item-info">
                    <code>({twoDigits(item.id + 1)}) / GOODS</code>
                    <h2>{product.title}</h2>
                    <p>
                      {product.ko} · {item.color}
                    </p>
                    <span>가격 문의</span>
                  </div>
                  <div className="bag-item-actions">
                    <div
                      className="bag-quantity"
                      aria-label={`${product.title} 수량`}
                    >
                      <button
                        onClick={() => change(item.id, item.color, -1)}
                        aria-label="수량 줄이기"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => change(item.id, item.color, 1)}
                        aria-label="수량 늘리기"
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="bag-remove"
                      onClick={() => remove(item.id, item.color)}
                    >
                      삭제
                    </button>
                  </div>
                </article>
              );
            })}
            <a className="bag-continue" href="#services">
              ← 상품 더 보기
            </a>
          </div>
          <aside className="bag-summary">
            <code>ORDER INQUIRY</code>
            <h2>Let's make it yours.</h2>
            <p>
              주문 정보를 작성해 주시면 상품 재고와 가격, 배송비를 확인해 안내해
              드립니다.
            </p>
            <div>
              <span>상품 수량</span>
              <strong>{quantity}개</strong>
            </div>
            <div>
              <span>상품 가격 · 배송비</span>
              <strong>문의 후 안내</strong>
            </div>
            <a className="bag-submit" href="#order">
              주문하기 <span>↗</span>
            </a>
            <small>주문서 작성 후 이메일로 보내주세요.</small>
          </aside>
        </div>
      )}
      <div className="bag-footer">
        SCORE &amp; CODE <span>GOODS / NOTE BY NOTE</span>
      </div>
    </main>
  );
}
