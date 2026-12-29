
export type DemoProduct = {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  emoji: string;
  color: string;
  description: string;
  stock: number;
};

export const demoProducts: DemoProduct[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    slug: "premium-wireless-headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.8,
    reviews: 124,
    emoji: "🎧",
    color: "#e9edff",
    description: "Enjoy immersive sound, comfortable ear cushions and a modern wireless listening experience.",
    stock: 25,
  },
  {
    id: 2,
    name: "Classic Everyday Sneakers",
    slug: "classic-everyday-sneakers",
    category: "Footwear",
    price: 1899,
    oldPrice: 2599,
    rating: 4.7,
    reviews: 89,
    emoji: "👟",
    color: "#fff0e2",
    description: "Comfortable everyday sneakers designed for casual outings and daily activities.",
    stock: 18,
  },
  {
    id: 3,
    name: "Minimalist Wrist Watch",
    slug: "minimalist-wrist-watch",
    category: "Watches",
    price: 2999,
    oldPrice: 3999,
    rating: 4.9,
    reviews: 210,
    emoji: "⌚",
    color: "#e6f4ee",
    description: "A minimalist watch with a timeless design that complements your everyday style.",
    stock: 12,
  },
  {
    id: 4,
    name: "Modern Casual Backpack",
    slug: "modern-casual-backpack",
    category: "Fashion",
    price: 1499,
    oldPrice: 1999,
    rating: 4.6,
    reviews: 76,
    emoji: "🎒",
    color: "#f4eaff",
    description: "A versatile backpack with a spacious design for work, travel and everyday use.",
    stock: 30,
  },
  {
    id: 5,
    name: "Smart Bluetooth Speaker",
    slug: "smart-bluetooth-speaker",
    category: "Electronics",
    price: 1799,
    oldPrice: 2299,
    rating: 4.5,
    reviews: 65,
    emoji: "🔊",
    color: "#e5f3f7",
    description: "Portable Bluetooth speaker for enjoying music at home or on the go.",
    stock: 20,
  },
  {
    id: 6,
    name: "Premium Sunglasses",
    slug: "premium-sunglasses",
    category: "Accessories",
    price: 999,
    oldPrice: 1499,
    rating: 4.7,
    reviews: 98,
    emoji: "🕶️",
    color: "#fff0dc",
    description: "Stylish sunglasses designed to complete your everyday look.",
    stock: 40,
  },
  {
    id: 7,
    name: "Modern Table Lamp",
    slug: "modern-table-lamp",
    category: "Home & Living",
    price: 1299,
    oldPrice: 1699,
    rating: 4.4,
    reviews: 43,
    emoji: "💡",
    color: "#fff5df",
    description: "A modern table lamp that adds a warm and comfortable atmosphere to your space.",
    stock: 15,
  },
  {
    id: 8,
    name: "Premium Casual T-Shirt",
    slug: "premium-casual-tshirt",
    category: "Fashion",
    price: 799,
    oldPrice: 1199,
    rating: 4.6,
    reviews: 115,
    emoji: "👕",
    color: "#fce9ed",
    description: "A comfortable casual T-shirt made for everyday wear.",
    stock: 50,
  },
];

export function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}
