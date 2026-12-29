"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";

import { DemoProduct, formatPrice } from "@/lib/demo-products";

import { addToCart } from "@/lib/demo-cart";

export default function ProductDetails({ product }: { product: DemoProduct }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );

  return (
    <main className="product-detail-page">
      <div className="container">
        <Link href="/products" className="back-link">
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        <div className="product-detail-grid">
          <div
            className="detail-image"
            style={{ backgroundColor: product.color }}
          >
            <span className="detail-sale-badge">{discount}% OFF</span>
            <span>{product.emoji}</span>
          </div>

          <div className="detail-content">
            <span className="eyebrow">{product.category}</span>

            <h1>{product.name}</h1>

            <div className="detail-rating">
              <Star size={18} fill="#f5a623" color="#f5a623" />
              <strong>{product.rating}</strong>
              <span>({product.reviews} customer reviews)</span>
            </div>

            <div className="detail-price">
              <strong>{formatPrice(product.price)}</strong>
              <del>{formatPrice(product.oldPrice)}</del>
              <span>{discount}% OFF</span>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="stock-status">
              <Check size={17} />
              In Stock ({product.stock} available)
            </div>

            <div className="quantity-section">
              <span>Quantity</span>

              <div className="quantity-control">
                <button
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>

                <strong>{quantity}</strong>

                <button
                  onClick={() =>
                    setQuantity((current) =>
                      Math.min(product.stock, current + 1),
                    )
                  }
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="detail-actions">
              <button
                className="detail-add-button"
                onClick={() => {
                  addToCart(product.id, quantity);
                  setMessage("Product successfully added to cart!");
                  router.refresh();
                }}
              >
                <ShoppingBag size={19} />
                Add to Cart
              </button>

              <button
                className="detail-wishlist"
                onClick={() =>
                  setMessage("Wishlist feature હજી demo mode માં છે.")
                }
                aria-label="Add to wishlist"
              >
                <Heart size={20} />
              </button>
            </div>

            {message && <p className="demo-message">{message}</p>}

            <div className="detail-benefits">
              <div>
                <Truck size={22} />
                <span>
                  <strong>Delivery</strong>
                  <small>Shipping details at checkout</small>
                </span>
              </div>

              <div>
                <ShieldCheck size={22} />
                <span>
                  <strong>Secure Shopping</strong>
                  <small>Protected checkout experience</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
