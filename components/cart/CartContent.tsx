
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

import {
  getCartDetails,
  getCartItems,
  saveCartItems,
} from "@/lib/demo-cart";

import { formatPrice } from "@/lib/demo-products";

export default function CartContent() {
  const [items, setItems] = useState<
    ReturnType<typeof getCartDetails>
  >([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const updateCart = () => {
      setItems(getCartDetails());
    };

    updateCart();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);

    window.addEventListener("shopnexa-cart-updated", updateCart);

    return () => {
      window.removeEventListener(
        "shopnexa-cart-updated",
        updateCart
      );
    };
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  function updateQuantity(productId: number, quantity: number) {
    const currentItems = getCartItems();
    const updated = currentItems.map((item) => {
      if (item.productId !== productId) return item;

      const product = items.find(
        (cartItem) => cartItem.productId === productId
      )?.product;

      return {
        ...item,
        quantity: Math.min(product?.stock || 1, Math.max(1, quantity)),
      };
    });

    saveCartItems(updated);
    setItems(getCartDetails());
  }

  function removeItem(productId: number) {
    const updated = getCartItems().filter(
      (item) => item.productId !== productId
    );

    saveCartItems(updated);
    setItems(getCartDetails());
  }

  function clearCart() {
    saveCartItems([]);
    setItems([]);
  }

  if (!loaded) {
    return <div className="cart-loading">Loading cart...</div>;
  }

  return (
    <main className="cart-page">
      <div className="container">
        <div className="cart-heading">
          <div>
            <span className="eyebrow">YOUR SHOPPING BAG</span>
            <h1>Shopping Cart</h1>
            <p>
              {items.length} different products in your cart
            </p>
          </div>

          <Link href="/products" className="continue-shopping">
            Continue Shopping →
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <ShoppingCart size={48} />
            </div>
            <h2>Your cart is empty</h2>
            <p>
              Looks like you haven&apos;t added anything to your cart yet.
            </p>
            <Link href="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-items-section">
              <div className="cart-table-heading">
                <h2>Cart Items ({items.length})</h2>
                <button onClick={clearCart}>Clear Cart</button>
              </div>

              {items.map((item) => (
                <article
                  className="cart-item"
                  key={item.productId}
                >
                  <div
                    className="cart-item-image"
                    style={{
                      backgroundColor: item.product.color,
                    }}
                  >
                    {item.product.emoji}
                  </div>

                  <div className="cart-item-details">
                    <span>{item.product.category}</span>
                    <h3>{item.product.name}</h3>
                    <strong>
                      {formatPrice(item.product.price)}
                    </strong>
                  </div>

                  <div className="cart-item-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.quantity - 1
                        )
                      }
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <strong>{item.quantity}</strong>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="cart-item-total">
                    <strong>{formatPrice(item.subtotal)}</strong>
                    <button
                      onClick={() => removeItem(item.productId)}
                      aria-label="Remove product"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <strong className="free-shipping">Free</strong>
              </div>

              <div className="summary-row">
                <span>Tax</span>
                <strong>Calculated at checkout</strong>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <Link
                href="/checkout"
                className="checkout-button"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </Link>

              <div className="cart-secure">
                <ShoppingBag size={17} />
                Secure checkout experience
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
