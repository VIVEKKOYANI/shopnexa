
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <span className="hero-tag">NEW COLLECTION 2026</span>

          <h1>
            Discover Your
            <br />
            <span>Everyday Style.</span>
          </h1>

          <p>
            Explore premium products, discover new trends,
            and enjoy a shopping experience designed around you.
          </p>

          <div className="hero-buttons">
            <Link href="/products" className="btn-primary">
              Shop Now
            </Link>
            <Link href="/categories" className="btn-secondary">
              Explore Categories
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>10K+</strong>
              <span>Happy Customers</span>
            </div>
            <div>
              <strong>500+</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>4.9/5</strong>
              <span>Customer Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-card">
            <div className="hero-image-circle">
              <span>SHOP</span>
              <strong>SMART.</strong>
            </div>
            <div className="hero-floating-card">
              <span>Discover More</span>
              <strong>New Arrivals ✨</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
