import { useState } from "react";


const blogs = [
  {
    id: 1,
    title: "Top 10 Flowers for Valentine's Day",
    date: "February 1, 2026",
    category: "Tips & Ideas",
    image: "/images/roses-1.png",
    excerpt: "Valentine's Day is just around the corner! Discover the most romantic flowers to express your love and make your special someone feel truly cherished.",
    content: "Valentine's Day is the perfect occasion to express your feelings through the timeless beauty of flowers. From classic red roses to exotic orchids, each flower carries a unique message of love..."
  },
  {
    id: 2,
    title: "How to Keep Your Flowers Fresh Longer",
    date: "March 15, 2026",
    category: "Care Tips",
    image: "/images/bouquets-1.png",
    excerpt: "Want your beautiful blooms to last as long as possible? Follow these expert tips from our florists to extend the life of your fresh flower arrangements.",
    content: "Fresh flowers are a beautiful addition to any home or occasion. To keep them looking their best, start by trimming the stems at an angle..."
  },
  {
    id: 3,
    title: "The Perfect Flowers for Every Occasion",
    date: "April 1, 2026",
    category: "Flower Guide",
    image: "/images/cart-pink-big-roses-round-bouquet.png",
    excerpt: "Not sure which flowers to choose for your special occasion? Our comprehensive guide covers everything from birthdays to weddings and beyond.",
    content: "Choosing the right flowers for an occasion can feel overwhelming with so many beautiful options available..."
  },
  {
    id: 4,
    title: "Wedding Flower Trends for 2026",
    date: "April 10, 2026",
    category: "Trends",
    image: "/images/bridal-1.png",
    excerpt: "Planning your dream wedding? Discover the hottest floral trends for 2026 that will make your special day absolutely unforgettable.",
    content: "Wedding flowers set the tone for your entire celebration. In 2026, we're seeing a beautiful shift towards organic, garden-inspired arrangements..."
  },
  {
    id: 5,
    title: "The Meaning Behind Popular Flowers",
    date: "April 15, 2026",
    category: "Flower Guide",
    image: "/images/tulips-1.png",
    excerpt: "Did you know that every flower carries a special meaning? Learn the language of flowers and send the perfect message with your next floral gift.",
    content: "The Victorian era popularized the language of flowers, known as floriography. Each bloom carries its own unique meaning and symbolism..."
  },
  {
    id: 6,
    title: "How to Style Flowers in Your Home",
    date: "April 20, 2026",
    category: "Home Decor",
    image: "/images/random-yellow-table-squarevase.png",
    excerpt: "Fresh flowers can transform any space into a beautiful sanctuary. Learn our expert tips for styling flowers throughout your home.",
    content: "Adding fresh flowers to your home is one of the easiest ways to elevate your interior design. Here are our top tips for styling flowers in every room..."
  },
];

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Tips & Ideas", "Care Tips", "Flower Guide", "Trends", "Home Decor"];

  const filteredBlogs = selectedCategory === "All"
    ? blogs
    : blogs.filter((b) => b.category === selectedCategory);

  return (
    <main style={{ paddingTop: "120px" }}>
      {/* Header */}
      <section className="text-center py-16 px-6">
        <h1 className="text-3xl tracking-widest font-light mb-4" style={{ color: "#8B6914" }}>
          OUR BLOG
        </h1>
        <p className="text-sm text-gray-400">
          Tips, inspiration and flower stories from our expert florists
        </p>
      </section>

      {/* Category Filter */}
      <section className="max-w-6xl mx-auto px-6 mb-8">
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs tracking-widest px-4 py-2 border transition ${
                selectedCategory === cat
                  ? "border-amber-800 bg-amber-800 text-white"
                  : "border-gray-200 text-gray-500 hover:border-amber-800 hover:text-amber-800"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <div key={blog.id} className="group">
              {/* Image */}
              <div style={{ overflow: "hidden", marginBottom: "16px" }}>
                <img
                  src={blog.image}
                  alt={blog.title}
                  style={{
                    width: "100%",
                    height: "240px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.5s"
                  }}
                  className="group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs tracking-widest" style={{ color: "#8B6914" }}>
                    {blog.category.toUpperCase()}
                  </span>
                  <span className="text-gray-200">|</span>
                  <span className="text-xs text-gray-400">{blog.date}</span>
                </div>
                <h3 className="text-base font-medium text-gray-800 mb-3 hover:text-amber-800 transition cursor-pointer">
                  {blog.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {blog.excerpt}
                </p>
                <button className="text-xs tracking-widest text-amber-800 hover:underline flex items-center gap-1">
                  READ MORE <span></span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Blog;