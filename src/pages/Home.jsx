import { useState } from "react";
import { Link } from "react-router-dom";
import { products, categories } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import HeroSlider from "../components/HeroSlider.jsx";
import FlowerStrip from "../components/FlowerStrip";

function Home() {
  const [activeTab, setActiveTab] = useState("bestsellers");
  const [activeFaq, setActiveFaq] = useState(null);

  const filteredProducts = products
    .filter((p) => activeTab === "bestsellers" ? p.bestseller : p.newRelease)
    .slice(0, 16); // 👈 limit to 16

  const faqs = [
    { q: "Can I select any arrangement online from the website?", a: "Yes! You can browse and order any arrangement directly from our website." },
    { q: "Can you deliver on the same day of the order?", a: "Yes, we offer same-day delivery for orders placed before 12PM." },
    { q: "Can I place an order for a flower bouquet from any country?", a: "Yes, we accept international orders. Please contact us for details." },
    { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, GCash, Maya and Cash on Delivery." },
    { q: "Can I send flowers on weekends and public holidays?", a: "Yes! We deliver 7 days a week including public holidays." },
  ];

  const reviews = [
    { text: "Casa De Flowers made my Valentine's Day special! Their beautiful flower selection and timely delivery ensured my surprise arrived perfectly.", name: "Maria Santos", location: "Abu Dhabi" },
    { text: "I have been choosing Casa De Flowers for my husband's birthday for the past 2 years. They are always on time and extremely fresh!", name: "Jessica Reyes", location: "Dubai" },
    { text: "I am in love with the quality of service they provide. Their flowers truly speak luxury and elegance.", name: "Anna Cruz", location: "Fujairah" },
  ];

  const catPath = (name) => name.toLowerCase().replace(/\s+/g, "-").replace(/'/g, "");

  return (
    <main>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Most Popular Products */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl tracking-widest font-light"
            style={{ color: "#8B6914", letterSpacing: "0.05em", fontWeight: "400" }}>
            MOST POPULAR PRODUCTS
          </h2>
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`text-xs tracking-widest pb-1 transition ${activeTab === "bestsellers"
                ? "border-b-2 border-amber-800 text-amber-800"
                : "text-gray-400 hover:text-amber-800"}`}
            >
              BEST SELLERS
            </button>
            <button
              onClick={() => setActiveTab("newrelease")}
              className={`text-xs tracking-widest pb-1 transition ${activeTab === "newrelease"
                ? "border-b-2 border-amber-800 text-amber-800"
                : "text-gray-400 hover:text-amber-800"}`}
            >
              NEW RELEASE
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/shop"
            className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition inline-block"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: "60px 40px" }}>
        <style>{`
          .cat-card {
            position: relative;
            overflow: hidden;
            cursor: pointer;
            display: block;
          }
          .cat-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
            display: block;
          }
          .cat-card:hover img { transform: scale(1.06); }
           .cat-label {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255,255,255,0.92);
  padding: 6px 10px;
  font-size: 9px;
  letter-spacing: 0.1em;
  color: #1f2937;
  font-weight: 500;
  white-space: nowrap;
  transition: background 0.3s ease, color 0.3s ease;
  max-width: 90%;           
  text-align: center;       
  white-space: normal;      
  line-height: 1.3;         
}
          .cat-card:hover .cat-label {
            background: rgba(139,105,20,0.92);
            color: white;
          }
          @media (max-width: 768px) {
            .cat-large { height: 180px !important; }
            .cat-small { height: 86px !important; }
            .cat-medium { height: 130px !important; }
            .cat-equal { height: 130px !important; }
            .cat-label {
    font-size: 8px !important;      
    padding: 4px 8px !important;     
    letter-spacing: 0.08em !important;
  }
          }
        `}</style>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl tracking-widest font-light" style={{ color: "#8B6914" }}>
            SHOP BY CATEGORY
          </h2>
          <Link to="/shop" className="text-xs tracking-widest text-gray-400 flex items-center gap-2 hover:text-amber-800 transition">
            <span style={{ width: "60px", height: "1px", backgroundColor: "#d1d5db", display: "inline-block" }} />
            DISCOVER MORE
          </Link>
        </div>

        {/* Row 1 — Large left + 2 stacked right */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
          <Link to={`/shop/${catPath(categories[0]?.name)}`}
            className="cat-card cat-large" style={{ height: "500px" }}>
            <img src={categories[0]?.image} alt={categories[0]?.name} />
            <div className="cat-label">{categories[0]?.name.toUpperCase()}</div>
          </Link>
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: "8px" }}>
            <Link to={`/shop/${catPath(categories[1]?.name)}`}
              className="cat-card cat-small" style={{ height: "246px" }}>
              <img src={categories[1]?.image} alt={categories[1]?.name} />
              <div className="cat-label">{categories[1]?.name.toUpperCase()}</div>
            </Link>
            <Link to={`/shop/${catPath(categories[2]?.name)}`}
              className="cat-card cat-small" style={{ height: "246px" }}>
              <img src={categories[2]?.image} alt={categories[2]?.name} />
              <div className="cat-label">{categories[2]?.name.toUpperCase()}</div>
            </Link>
          </div>
        </div>

        {/* Row 2 — 2 stacked left + Large right */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: "8px" }}>
            <Link to={`/shop/${catPath(categories[3]?.name)}`}
              className="cat-card cat-small" style={{ height: "246px" }}>
              <img src={categories[3]?.image} alt={categories[3]?.name} />
              <div className="cat-label">{categories[3]?.name.toUpperCase()}</div>
            </Link>
            <Link to={`/shop/${catPath(categories[4]?.name)}`}
              className="cat-card cat-small" style={{ height: "246px" }}>
              <img src={categories[4]?.image} alt={categories[4]?.name} />
              <div className="cat-label">{categories[4]?.name.toUpperCase()}</div>
            </Link>
          </div>
          <Link to={`/shop/${catPath(categories[5]?.name)}`}
            className="cat-card cat-large" style={{ height: "500px" }}>
            <img src={categories[5]?.image} alt={categories[5]?.name} />
            <div className="cat-label">{categories[5]?.name.toUpperCase()}</div>
          </Link>
        </div>

        {/* Row 3 — 3 equal */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "8px" }}>
          {categories.slice(6, 9).map((cat) => (
            <Link key={cat.id} to={`/shop/${catPath(cat.name)}`}
              className="cat-card cat-medium" style={{ height: "300px" }}>
              <img src={cat.image} alt={cat.name} />
              <div className="cat-label">{cat.name.toUpperCase()}</div>
            </Link>
          ))}
        </div>

        {/* Row 4 — Large left + 2 stacked right */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
          <Link to={`/shop/${catPath(categories[9]?.name)}`}
            className="cat-card cat-large" style={{ height: "500px" }}>
            <img src={categories[9]?.image} alt={categories[9]?.name} />
            <div className="cat-label">{categories[9]?.name.toUpperCase()}</div>
          </Link>
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: "8px" }}>
            <Link to={`/shop/${catPath(categories[10]?.name)}`}
              className="cat-card cat-small" style={{ height: "246px" }}>
              <img src={categories[10]?.image} alt={categories[10]?.name} />
              <div className="cat-label">{categories[10]?.name.toUpperCase()}</div>
            </Link>
            <Link to={`/shop/${catPath(categories[11]?.name)}`}
              className="cat-card cat-small" style={{ height: "246px" }}>
              <img src={categories[11]?.image} alt={categories[11]?.name} />
              <div className="cat-label">{categories[11]?.name.toUpperCase()}</div>
            </Link>
          </div>
        </div>

        {/* Row 5 — last 2 equal */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          {categories.slice(12, 14).map((cat) => (
            <Link key={cat.id} to={`/shop/${catPath(cat.name)}`}
              className="cat-card cat-equal" style={{ height: "300px" }}>
              <img src={cat.image} alt={cat.name} />
              <div className="cat-label">{cat.name.toUpperCase()}</div>
            </Link>
          ))}
        </div>
      </section>

      <FlowerStrip />

      {/* Franchise Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 my-16">
        <div className="bg-gray-50 flex items-center px-12 py-16">
          <div>
            <h2 className="text-2xl tracking-widest font-light text-gray-300 mb-6">
              FLOWER SHOP FRANCHISE
            </h2>
            <p className="text-sm text-gray-500 mb-8 leading-relaxed">
              Are you interested in joining the Casa de Flowers family as a florist franchisee? Please fill out the information below and we will get in touch with you.
            </p>
            <Link to="/" className="text-xs tracking-widest text-gray-500 hover:text-amber-800 flex items-center gap-3">
              <span className="w-12 h-px bg-gray-400 inline-block" />
              REQUEST NOW
            </Link>
          </div>
        </div>
        <div className="h-64 md:h-auto overflow-hidden">
          <img src="/images/table-3.png" alt="Franchise"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      </section>

      {/* Reviews */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl tracking-widest font-light" style={{ color: "#8B6914" }}>
            OUR REVIEWS
          </h2>
          <Link to="/" className="text-xs tracking-widest text-gray-400 hover:text-amber-800 flex items-center gap-2">
            <span className="w-16 h-px bg-gray-300 inline-block" />
            SEE ALL REVIEWS
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="border border-gray-100 p-6">
              <p className="text-sm text-gray-500 italic mb-6 leading-relaxed">"{review.text}"</p>
              <p className="text-sm font-medium text-gray-700">{review.name}</p>
              <p className="text-xs text-gray-400">· {review.location}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="grid grid-cols-1 md:grid-cols-2 my-16">
        <div className="h-64 md:h-auto overflow-hidden">
          <img src="/images/bouquets-110.png" alt="Newsletter"
            style={{ width: "90%", height: "90%", objectFit: "cover", display: "block" }} />
        </div>
        <div className="bg-gray-50 flex items-center px-12 py-16">
          <div className="w-full">
            <h2 className="text-xl tracking-widest font-light text-gray-400 mb-3">
              STAY UP WITH CASA DE FLOWERS NEWS
            </h2>
            <p className="text-sm text-gray-500 mb-8">We will only send you awesome emails</p>
            <input type="email" placeholder="Email"
              className="w-full border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-amber-800 bg-transparent mb-4" />
            <div className="flex items-center gap-2 mb-6">
              <input type="checkbox" id="privacy" className="accent-amber-800" />
              <label htmlFor="privacy" className="text-xs text-gray-500">
                I have read and accept the Privacy Policy
              </label>
            </div>
            <button className="bg-gray-700 hover:bg-amber-800 text-white text-xs tracking-widest px-8 py-3 transition">
              SUBSCRIBE NOW
            </button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="px-6 md:px-12 py-16 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl tracking-widest font-light mb-3" style={{ color: "#8B6914" }}>
          FAQS
        </h2>
        <p className="text-sm text-gray-400 italic mb-10">
          We are dedicated to offering you the finest flower delivery service experience. If you don't find the answer here, please contact us.
        </p>
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-gray-100">
            <button
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              className="w-full flex items-center justify-between py-5 text-left"
            >
              <span className="text-sm text-gray-600">{faq.q}</span>
              <span className="text-gray-400 text-xl">{activeFaq === i ? "−" : "+"}</span>
            </button>
            {activeFaq === i && (
              <p className="text-sm text-gray-400 pb-5">{faq.a}</p>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}

export default Home;
