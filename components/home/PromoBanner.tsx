
import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="container promo-section">
      <div className="promo-banner">
        <div>
          <span>LIMITED TIME OFFER</span>
          <h2>Make Every Purchase Count.</h2>
          <p>Discover your favorites and enjoy special offers.</p>
          <Link href="/products" className="promo-button">
            Explore Deals →
          </Link>
        </div>

        <div className="promo-decoration">
          <span>SALE</span>
          <strong>UP TO</strong>
          <b>50%</b>
          <span>OFF</span>
        </div>
      </div>
    </section>
  );
}
