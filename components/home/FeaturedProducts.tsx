
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.8,
    emoji: "🎧",
    color: "#e9edff",
  },
  {
    id: 2,
    name: "Classic Everyday Sneakers",
    category: "Footwear",
    price: 1899,
    oldPrice: 2599,
    rating: 4.7,
    emoji: "👟",
    color: "#fff0e2",
  },
  {
    id: 3,
    name: "Minimalist Wrist Watch",
    category: "Accessories",
    price: 2999,
    oldPrice: 3999,
    rating: 4.9,
    emoji: "⌚",
    color: "#e6f4ee",
  },
  {
    id: 4,
    name: "Modern Casual Backpack",
    category: "Fashion",
    price: 1499,
    oldPrice: 1999,
    rating: 4.6,
    emoji: "🎒",
    color: "#f4eaff",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="section featured-section">
      <div className="container">
        <div className="section-heading heading-between">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured Products</h2>
            <p>Our most loved picks, selected for you.</p>
          </div>

          <Link href="/products" className="view-all">
            View All Products →
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div
                className="product-image"
                style={{ backgroundColor: product.color }}
              >
                <span className="product-badge">Sale</span>
                <button
                  className="wishlist-btn"
                  aria-label="Add to wishlist"
                >
                  <Heart size={19} />
                </button>
                <span className="product-emoji">{product.emoji}</span>
                <button className="quick-add">
                  <ShoppingBag size={17} />
                  Quick Add
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>
                <h3>{product.name}</h3>

                <div className="product-rating">
                  <Star size={15} fill="#f5a623" color="#f5a623" />
                  <span>{product.rating}</span>
                </div>

                <div className="product-price">
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                  <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
