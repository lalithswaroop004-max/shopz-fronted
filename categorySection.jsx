

const categories = [
  "Electronics",
  "Fashion",
  "Home Appliances",
  "Beauty",
  "Books",
  "Sports"
];

function CategorySection() {
  return (
    <section className="categories">
      <h2>Shop by Category</h2>

      <div className="category-container">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <h3>{category}</h3>
            <a href="/products">Explore Products</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;

