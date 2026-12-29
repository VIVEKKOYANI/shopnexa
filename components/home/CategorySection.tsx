
const categories = [
  { name: "Electronics", icon: "🎧", color: "#e8edff" },
  { name: "Fashion", icon: "👕", color: "#fce9ed" },
  { name: "Footwear", icon: "👟", color: "#fff0dc" },
  { name: "Watches", icon: "⌚", color: "#e7f5ee" },
  { name: "Accessories", icon: "👜", color: "#f1eaff" },
  { name: "Home & Living", icon: "🏠", color: "#e5f3f7" },
];

export default function CategorySection() {
  return (
    <section className="section container">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE COLLECTIONS</span>
          <h2>Shop by Category</h2>
          <p>Find everything you love in one place.</p>
        </div>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <a
            href="/categories"
            className="category-card"
            key={category.name}
          >
            <div
              className="category-icon"
              style={{ backgroundColor: category.color }}
            >
              {category.icon}
            </div>
            <h3>{category.name}</h3>
            <span>Explore →</span>
          </a>
        ))}
      </div>
    </section>
  );
}
