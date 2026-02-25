const categories = [
  "Plumber",
  "Electrician",
  "Cleaner",
  "Painter",
  "Driver",
  "Babysitter",
];

function CategoryGrid({ setSkill }) {
  return (
    <section className="category-section">
      <div className="container">
        <h3 className="section-title">Popular Services</h3>

        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat}
              className="category-card"
              onClick={() => setSkill(cat)}
            >
              {cat}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryGrid;