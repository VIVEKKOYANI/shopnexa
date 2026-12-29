
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, LockKeyhole } from "lucide-react";

import {
  getCartDetails,
  getCartItems,
  saveCartItems,
} from "@/lib/demo-cart";

import { formatPrice } from "@/lib/demo-products";

type Address = {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

const initialAddress: Address = {
  fullName: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

export default function CheckoutContent() {
  const [items, setItems] = useState<
    ReturnType<typeof getCartDetails>
  >([]);
  const [address, setAddress] = useState(initialAddress);
  const [submitted, setSubmitted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(getCartDetails());
    setLoaded(true);
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const shipping = 0;
  const total = subtotal + shipping;

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = event.target;

    setAddress((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Your cart is empty. Add products before checkout.");
      return;
    }

    setSubmitted(true);
    saveCartItems([]);
    setItems([]);
  }

  if (!loaded) {
    return <div className="cart-loading">Loading checkout...</div>;
  }

  if (submitted) {
    return (
      <main className="checkout-page">
        <div className="container">
          <div className="order-success">
            <CheckCircle2 size={65} />
            <span className="eyebrow">DEMO ORDER COMPLETE</span>
            <h1>Thank You for Your Order!</h1>
            <p>
              Your demo checkout was completed successfully.
              No real order or payment has been created.
            </p>
            <Link href="/products" className="btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <div className="container">
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Add products before proceeding to checkout.</p>
            <Link href="/products" className="btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <Link href="/cart" className="back-link">
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="checkout-heading">
          <span className="eyebrow">ALMOST THERE</span>
          <h1>Checkout</h1>
          <p>Complete your shipping information.</p>
        </div>

        <form
          className="checkout-layout"
          onSubmit={handleSubmit}
        >
          <section className="checkout-form">
            <div className="checkout-card">
              <h2>Shipping Information</h2>

              <div className="form-grid">
                <label className="form-field full-width">
                  Full Name
                  <input
                    name="fullName"
                    value={address.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </label>

                <label className="form-field">
                  Email Address
                  <input
                    type="email"
                    name="email"
                    value={address.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="form-field">
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    value={address.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    required
                    minLength={7}
                    maxLength={20}
                  />
                </label>

                <label className="form-field full-width">
                  Address Line 1
                  <input
                    name="addressLine1"
                    value={address.addressLine1}
                    onChange={handleChange}
                    placeholder="House number, street name"
                    required
                    minLength={5}
                  />
                </label>

                <label className="form-field full-width">
                  Address Line 2 (Optional)
                  <input
                    name="addressLine2"
                    value={address.addressLine2}
                    onChange={handleChange}
                    placeholder="Apartment, landmark, etc."
                  />
                </label>

                <label className="form-field">
                  City
                  <input
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                  />
                </label>

                <label className="form-field">
                  State
                  <input
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    placeholder="State"
                    required
                  />
                </label>

                <label className="form-field">
                  Postal Code
                  <input
                    name="postalCode"
                    value={address.postalCode}
                    onChange={handleChange}
                    placeholder="Postal code"
                    required
                  />
                </label>

                <label className="form-field">
                  Country
                  <input
                    name="country"
                    value={address.country}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>
            </div>

            <div className="checkout-card payment-placeholder">
              <div>
                <LockKeyhole size={21} />
                <div>
                  <h2>Payment Method</h2>
                  <p>
                    PayPal Sandbox integration will be added
                    in a later step.
                  </p>
                </div>
              </div>

              <div className="paypal-placeholder">
                PayPal — Coming Soon
              </div>
            </div>

            {error && (
              <p className="checkout-error">{error}</p>
            )}

            <button type="submit" className="place-order-button">
              Complete Demo Checkout
            </button>

            <p className="demo-disclaimer">
              Demo only. This does not charge money or create a real order.
            </p>
          </section>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            {items.map((item) => (
              <div className="checkout-product" key={item.productId}>
                <div
                  className="checkout-product-image"
                  style={{ backgroundColor: item.product.color }}
                >
                  {item.product.emoji}
                  <span>{item.quantity}</span>
                </div>

                <div>
                  <strong>{item.product.name}</strong>
                  <span>{formatPrice(item.product.price)}</span>
                </div>

                <b>{formatPrice(item.subtotal)}</b>
              </div>
            ))}

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <strong className="free-shipping">Free</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}
