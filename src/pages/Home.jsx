
import { useState } from "react";
import { Link } from "react-router-dom";
import { products, categories } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import HeroSlider from "../components/HeroSlider.jsx";

function Home() {
  const [activeTab, setActiveTab] = useState("bestsellers");
  const [activeFaq, setActiveFaq] = useState(null);

  const filteredProducts = products.filter((p) =>
    activeTab === "bestsellers" ? p.bestseller : p.newRelease
  );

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

  return (
  <main>
     {/* Hero Slider */}
<HeroSlider />
      {/* Most Popular Products */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl tracking-widest font-light" style={{ color: "#8B6914" }}>
            MOST POPULAR PRODUCTS
          </h2>
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`text-xs tracking-widest pb-1 transition ${
                activeTab === "bestsellers"
                  ? "border-b-2 border-amber-800 text-amber-800"
                  : "text-gray-400 hover:text-amber-800"
              }`}
            >
              BEST SELLERS
            </button>
            <button
              onClick={() => setActiveTab("newrelease")}
              className={`text-xs tracking-widest pb-1 transition ${
                activeTab === "newrelease"
                  ? "border-b-2 border-amber-800 text-amber-800"
                  : "text-gray-400 hover:text-amber-800"
              }`}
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
            className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </section>

      {/* Our Categories */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl tracking-widest font-light" style={{ color: "#8B6914" }}>
            OUR CATEGORIES
          </h2>
          <Link to="/shop" className="text-xs tracking-widest text-gray-400 hover:text-amber-800 flex items-center gap-2">
            <span className="w-16 h-px bg-gray-300 inline-block" />
            DISCOVER MORE
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
  <Link key={cat.id} to={`/shop/${cat.name.toLowerCase().replace(/ /g, "-")}`} style={{ position: "relative", display: "block", overflow: "hidden" }}>
    <img
      src={cat.image}
      alt={cat.name}
      style={{ width: "100%", height: "250px", objectFit: "cover", display: "block" }}
    />
    <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.2)" }} />
    <div style={{ position: "absolute", bottom: "16px", left: "50%", transform: "translateX(-50%)" }}>
      <div style={{ backgroundColor: "white", padding: "8px 24px" }}>
        <p style={{ fontSize: "12px", letterSpacing: "0.2em", color: "#1f2937", whiteSpace: "nowrap" }}>
          {cat.name.toUpperCase()}
        </p>
      </div>
    </div>
  </Link>
))}
        </div>
      </section>

      {/* Franchise Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 my-16">
        <div className="bg-gray-50 flex items-center px-12 py-16">
          <div>
            <h2 className="text-2xl tracking-widest font-light text-gray-300 mb-6">
              FLOWER SHOP FRANCHISE
            </h2>
            <p className="text-sm text-gray-500 mb-8 leading-relaxed">
              Are you interested in joining the Maison Des Fleurs family as a florist franchisee? Please fill out the information below and we will get in touch with you.
            </p>
            <Link
              to="/"
              className="text-xs tracking-widest text-gray-500 hover:text-amber-800 flex items-center gap-3"
            >
              <span className="w-12 h-px bg-gray-400 inline-block" />
              REQUEST NOW
            </Link>
          </div>
        </div>
        <div className="h-64 md:h-auto overflow-hidden">
          <img
  src="/images/about-casa.png"
  alt="Franchise"
  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
/>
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
              <p className="text-sm text-gray-500 italic mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <p className="text-sm font-medium text-gray-700">{review.name}</p>
              <p className="text-xs text-gray-400">· {review.location}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="grid grid-cols-1 md:grid-cols-2 my-16">
        <div className="h-64 md:h-auto overflow-hidden">
          <img
 src="/images/events-opening-white-flowers.png"
  alt="Newsletter"
  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
/>
        </div>
        <div className="bg-gray-50 flex items-center px-12 py-16">
          <div className="w-full">
            <h2 className="text-xl tracking-widest font-light text-gray-400 mb-3">
              STAY UP WITH MAISON DES FLEURS NEWS
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              We will only send you awesome emails
            </p>
            <input
              type="email"
              placeholder="Email"
              className="w-full border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-amber-800 bg-transparent mb-4"
            />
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
