
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  UserRound,
  Heart,
} from "lucide-react";

import { getCartCount } from "@/lib/demo-cart";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      setCartCount(getCartCount());
    };

    updateCount();

    window.addEventListener("shopnexa-cart-updated", updateCount);

    return () => {
      window.removeEventListener(
        "shopnexa-cart-updated",
        updateCount
      );
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="container navbar-inner">
          <Link href="/" className="logo">
            Shop<span>Nexa</span>
          </Link>

          <div className="search-box">
            <Search size={19} />
            <input placeholder="Search products..." />
            <Link href="/products" className="search-submit">
              Search
            </Link>
          </div>

          <div className="nav-actions">
            <Link href="/account" aria-label="Account">
              <UserRound />
            </Link>

            <Link href="/wishlist" aria-label="Wishlist">
              <Heart />
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="cart-link"
            >
              <ShoppingBag />
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <div className="container nav-menu-inner">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/products" onClick={() => setMenuOpen(false)}>Shop All</Link>
          <Link href="/categories" onClick={() => setMenuOpen(false)}>Categories</Link>
          <Link href="/products?featured=true" onClick={() => setMenuOpen(false)}>Featured</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      </nav>
    </header>
  );
}
