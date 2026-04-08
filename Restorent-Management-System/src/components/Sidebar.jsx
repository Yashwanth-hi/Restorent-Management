import React from "react";

export default function Sidebar({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="sidebar">

      <h3 className="menu">🍽️ Menu</h3>

      <div className="nav flex-column nav-pills">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`nav-link text-start mb-2 ${
              selectedCategory === cat
                ? "active bg-warning text-dark fw-bold"
                : "text-white"
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === "Starter" && "🍢 "}
            {cat === "Main" && "🍛 "}
            {cat === "Dessert" && "🍰 "}
            {cat === "Drinks" && "🥤 "}
            {cat === "All" && "📋 "}
            
            {cat}
          </button>
        ))}
      </div>

    </div>
  );
}