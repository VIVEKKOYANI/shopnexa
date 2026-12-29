
import { demoProducts } from "@/lib/demo-products";

export type CartItem = {
  productId: number;
  quantity: number;
};

const CART_KEY = "shopnexa-demo-cart";

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) as CartItem[] : [];
  } catch {
    return [];
  }
}

export function saveCartItems(items: CartItem[]) {
  if (typeof window === "undefined") return;

  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("shopnexa-cart-updated"));
}

export function addToCart(productId: number, quantity = 1) {
  const items = getCartItems();
  const existing = items.find((item) => item.productId === productId);
  const product = demoProducts.find((item) => item.id === productId);

  if (!product) return;

  if (existing) {
    existing.quantity = Math.min(
      product.stock,
      existing.quantity + quantity
    );
  } else {
    items.push({
      productId,
      quantity: Math.min(product.stock, quantity),
    });
  }

  saveCartItems(items);
}

export function getCartDetails() {
  return getCartItems()
    .map((item) => {
      const product = demoProducts.find(
        (product) => product.id === item.productId
      );

      if (!product) return null;

      return {
        ...item,
        product,
        subtotal: product.price * item.quantity,
      };
    })
    .filter((item) => item !== null);
}

export function getCartCount() {
  return getCartItems().reduce(
    (total, item) => total + item.quantity,
    0
  );
}

export function getCartSubtotal() {
  return getCartDetails().reduce(
    (total, item) => total + item.subtotal,
    0
  );
}
