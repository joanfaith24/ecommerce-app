import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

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

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/&/g, "and")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function normalizeValue(value) {
  return value
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "")
    .replace(/s$/, "");
}

function getCategoryFromSlug(categorySlug) {
  if (!categorySlug) return "All";

  const matchedCategory = categories.find(
    (cat) => slugify(cat) === categorySlug
  );

  return matchedCategory || "All";
}

function Shop() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    setSelectedCategory(getCategoryFromSlug(category));
  }, [category]);

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);

    if (cat === "All") {
      navigate("/shop");
    } else {
      navigate(`/shop/${slugify(cat)}`);
    }
  };

  const filteredProducts = products
    .filter((product) => {
      if (selectedCategory === "All") return true;

      return (
        normalizeValue(product.category) === normalizeValue(selectedCategory)
      );
    })
    .filter((product) => {
      if (!searchQuery.trim()) return true;

      const query = normalizeValue(searchQuery);

      return (
        normalizeValue(product.name).includes(query) ||
        normalizeValue(product.category).includes(query)
      );
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <main
      className="max-w-7xl mx-auto px-6 md:px-12 py-12"
      style={{ paddingTop: "120px" }}
    >
      <div className="text-center mb-12">
        <h1
          className="text-3xl tracking-widest font-light mb-3"
          style={{ color: "#8B6914" }}
        >
          {searchQuery
            ? `${searchQuery.toUpperCase()}`
            : selectedCategory === "All"
              ? "OUR SHOP"
              : selectedCategory.toUpperCase()}
        </h1>

        <p className="text-sm text-gray-400">
          Explore our extensive range of splendid flowers and gifts
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-48 shrink-0">
          <h3
            className="text-xs tracking-widest font-bold mb-4"
            style={{ color: "#8B6914" }}
          >
            CATEGORIES
          </h3>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`block text-sm mb-3 text-left transition ${
                selectedCategory === cat
                  ? "text-amber-800 font-medium"
                  : "text-gray-500 hover:text-amber-800"
              }`}
            >
              {cat}
            </button>
          ))}

          <h3
            className="text-xs tracking-widest font-bold mb-4 mt-8"
            style={{ color: "#8B6914" }}
          >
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

        <div className="flex-1">
          <p className="text-xs text-gray-400 mb-6 tracking-widest">
            {filteredProducts.length} PRODUCTS
          </p>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 mb-4">No products found</p>

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  navigate("/shop");
                }}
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
