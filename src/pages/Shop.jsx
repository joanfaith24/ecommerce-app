import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";


function Shop() {
  const { category } = useParams();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
const [searchParams] = useSearchParams();
const searchQuery = searchParams.get("search") || "";





  useEffect(() => {
    if (category) {
      const formatted = category
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      setSelectedCategory(formatted);
    } else {
      setSelectedCategory("All");
    }
  }, [category]);
const categories = [
  "All",
  "Bouquets",
  "Basket",
  "Vase",
  "Anniversary Flowers",
  "Birthday Flowers",
  "Balloons",
  "Weddings",
  "Special Events",
  "Valentine's Day",
  "Terrarium",
  "Home Decor",
  "Gift Sets",
  "Christmas Season",
  "Spring Season",
];

  const filteredProducts = products
    .filter((p) => selectedCategory === "All" || p.category === selectedCategory)
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 py-12" style={{ paddingTop: "120px" }}>
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl tracking-widest font-light mb-3" style={{ color: "#8B6914" }}>
          {selectedCategory === "All" ? "OUR SHOP" : selectedCategory.toUpperCase()}
        </h1>
        <p className="text-sm text-gray-400">
          Explore our extensive range of splendid flowers and gifts
        </p>
      </div>



      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-48 shrink-0">
          <h3 className="text-xs tracking-widest font-bold mb-4" style={{ color: "#8B6914" }}>
            CATEGORIES
          </h3>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`block text-sm mb-3 text-left transition ${
                selectedCategory === cat
                  ? "text-amber-800 font-medium"
                  : "text-gray-500 hover:text-amber-800"
              }`}
            >
              {cat}
            </button>
          ))}

          <h3 className="text-xs tracking-widest font-bold mb-4 mt-8" style={{ color: "#8B6914" }}>
            SORT BY
          </h3>
          {[
            { label: "Default", value: "default" },
            { label: "Price: Low to High", value: "price-asc" },
            { label: "Price: High to Low", value: "price-desc" },
            { label: "Name", value: "name" },
          ].map((sort) => (
            <button
              key={sort.value}
              onClick={() => setSortBy(sort.value)}
              className={`block text-sm mb-3 text-left transition ${
                sortBy === sort.value
                  ? "text-amber-800 font-medium"
                  : "text-gray-500 hover:text-amber-800"
              }`}
            >
              {sort.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          <p className="text-xs text-gray-400 mb-6 tracking-widest">
            {filteredProducts.length} PRODUCTS
          </p>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 mb-4">No products found in this category</p>
              <button
                onClick={() => setSelectedCategory("All")}
                className="text-amber-800 text-sm hover:underline"
              >
                View all products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Shop;