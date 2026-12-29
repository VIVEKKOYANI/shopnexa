
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Star, SlidersHorizontal } from "lucide-react";

import { demoProducts, formatPrice } from "@/lib/demo-products";

export default function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Footwear",
    "Watches",
    "Accessories",
    "Home & Living",
  ];

  const filteredProducts = useMemo(() => {
    let result = [...demoProducts];

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort]);

  return (
    <main className="catalog-page">
      <div className="container">
        <div className="catalog-header">
          <div>
            <span className="eyebrow">OUR COLLECTION</span>
            <h1>Discover Products</h1>
            <p>Find the perfect products for your everyday life.</p>
          </div>
          <div className="catalog-count">
            {filteredProducts.length} Products
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-search">
            <Search size={19} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
            />
          </div>

          <div className="catalog-sort">
            <SlidersHorizontal size={17} />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="catalog-layout">
          <aside className="category-sidebar">
            <h3>Categories</h3>

            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
                <span>
                  {item === "All"
                    ? demoProducts.length
                    : demoProducts.filter(
                        (product) => product.category === item
                      ).length}
                </span>
              </button>
            ))}
          </aside>

          <section className="catalog-results">
            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <Link
                    href={`/products/${product.slug}`}
                    className="product-card"
                    key={product.id}
                  >
                    <div
                      className="product-image"
                      style={{ backgroundColor: product.color }}
                    >
                      <span className="product-badge">Sale</span>
                      <span className="product-emoji">
                        {product.emoji}
                      </span>
                    </div>

                    <div className="product-info">
                      <span className="product-category">
                        {product.category}
                      </span>

                      <h3>{product.name}</h3>

                      <div className="product-rating">
                        <Star
                          size={15}
                          fill="#f5a623"
                          color="#f5a623"
                        />
                        <span>{product.rating}</span>
                        <span className="review-count">
                          ({product.reviews})
                        </span>
                      </div>

                      <div className="product-price">
                        <strong>{formatPrice(product.price)}</strong>
                        <del>{formatPrice(product.oldPrice)}</del>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-products">
                <span>🔍</span>
                <h2>No products found</h2>
                <p>Try another search or select a different category.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
