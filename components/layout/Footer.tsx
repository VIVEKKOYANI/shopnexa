
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo">
            Shop<span>Nexa</span>
          </Link>
          <p>
            Your destination for quality products,
            everyday essentials and a better shopping experience.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div>
          <h3>Customer Service</h3>
          <Link href="/account">My Account</Link>
          <Link href="/orders">My Orders</Link>
          <Link href="/shipping">Shipping Policy</Link>
          <Link href="/returns">Returns</Link>
        </div>

        <div>
          <h3>Stay Connected</h3>
          <p>Discover new arrivals and exciting collections.</p>
          <span className="footer-email">support@shopnexa.com</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 ShopNexa. All rights reserved.</p>
        <p>Designed for a better shopping experience.</p>
      </div>
    </footer>
  );
}
