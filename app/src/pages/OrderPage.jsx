import { EMAIL } from "../data/contact";
import { goods } from "../data/content";
import { twoDigits } from "../data/format";

export default function OrderPage({ items }) {
  const products = items.filter((item) =>
    goods.some((good) => good.id === item.id),
  );
  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [
      "안녕하세요. 아래와 같이 주문 문의합니다.",
      "",
      "[상품]",
      ...products.map((item) => {
        const product = goods.find((good) => good.id === item.id);
        return `${product.title} (${twoDigits(item.id + 1)}) / ${item.color} / ${item.quantity}개`;
      }),
      "",
      "[주문자]",
      `이름: ${form.get("buyer")}`,
      `이메일: ${form.get("email")}`,
      `연락처: ${form.get("buyerPhone")}`,
      `입금자명: ${form.get("payer")}`,
      "",
      "[배송 정보]",
      `받는 분: ${form.get("recipient")}`,
      `연락처: ${form.get("recipientPhone")}`,
      `우편번호: ${form.get("postal")}`,
      `주소: ${form.get("address")}`,
      `상세 주소: ${form.get("addressDetail")}`,
      `배송 요청사항: ${form.get("note") || "없음"}`,
      "",
      "결제 방법: 계좌이체",
      "재고, 가격 및 배송비 안내를 부탁드립니다.",
    ];
    const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Score & Code 주문 문의")}&cc=${encodeURIComponent(form.get("email"))}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = mail;
  };
  return (
    <main className="bag-page order-page">
      <div className="bag-heading">
        <div>
          <code>ORDER / SCORE &amp; CODE GOODS</code>
          <h1>
            Order<span>.</span>
          </h1>
        </div>
        <p>
          Objects designed by Yool,
          <br />
          note by note.
        </p>
      </div>
      {products.length === 0 ? (
        <div className="bag-empty">
          <p>주문할 상품이 없습니다.</p>
          <a href="#services">상품 둘러보기 ↗</a>
        </div>
      ) : (
        <form className="order-layout" onSubmit={submit}>
          <div className="order-fields">
            <section className="order-section">
              <div className="order-section-title">
                <code>01 / INFORMATION</code>
                <h2>주문자 정보</h2>
              </div>
              <div className="order-grid">
                <label>
                  이름
                  <input name="buyer" autoComplete="name" required />
                </label>
                <label>
                  연락처
                  <input
                    name="buyerPhone"
                    type="tel"
                    autoComplete="tel"
                    required
                  />
                </label>
                <label className="order-wide">
                  이메일
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
                <label className="order-wide">
                  입금자명
                  <input name="payer" required />
                </label>
              </div>
            </section>
            <section className="order-section">
              <div className="order-section-title">
                <code>02 / DELIVERY</code>
                <h2>배송 정보</h2>
              </div>
              <div className="order-grid">
                <label>
                  받는 분
                  <input
                    name="recipient"
                    autoComplete="shipping name"
                    required
                  />
                </label>
                <label>
                  연락처
                  <input
                    name="recipientPhone"
                    type="tel"
                    autoComplete="shipping tel"
                    required
                  />
                </label>
                <label>
                  우편번호
                  <input
                    name="postal"
                    autoComplete="shipping postal-code"
                    required
                  />
                </label>
                <label className="order-wide">
                  주소
                  <input
                    name="address"
                    autoComplete="shipping address-line1"
                    required
                  />
                </label>
                <label className="order-wide">
                  상세 주소
                  <input
                    name="addressDetail"
                    autoComplete="shipping address-line2"
                    required
                  />
                </label>
                <label className="order-wide">
                  배송 요청사항 <span>(선택)</span>
                  <textarea name="note" rows="3" />
                </label>
              </div>
            </section>
          </div>
          <aside className="bag-summary order-summary">
            <code>03 / PAYMENT</code>
            <h2>계좌이체</h2>
            <p>
              상품 재고와 가격, 배송비를 확인한 뒤 입금 정보를 안내해 드립니다.
            </p>
            <div>
              <span>입금 계좌</span>
              <strong>추후 안내</strong>
            </div>
            <div>
              <span>예금주</span>
              <strong>추후 안내</strong>
            </div>
            <p className="order-deadline">
              입금 안내 후 2일 이내에 입금되지 않으면 주문이 취소됩니다.
            </p>
            <div className="order-items">
              <span>주문 상품</span>
              <strong>
                {products.reduce((sum, item) => sum + item.quantity, 0)}개
              </strong>
            </div>
            {products.map((item) => {
              const product = goods.find((good) => good.id === item.id);
              return (
                <p className="order-product" key={`${item.id}-${item.color}`}>
                  {product.title} · {item.color} × {item.quantity}
                </p>
              );
            })}
            <button className="bag-submit order-submit" type="submit">
              이메일로 주문서 보내기 <span>↗</span>
            </button>
            <small>
              메일 앱에서 내용을 확인하고 직접 보내주세요. 작성한 이메일 주소가
              참조에 추가됩니다.
            </small>
          </aside>
        </form>
      )}
      <div className="bag-footer">
        SCORE &amp; CODE <span>GOODS / NOTE BY NOTE</span>
      </div>
    </main>
  );
}
