
import { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Maria Santos",
    location: "Manila",
    rating: 5,
    date: "April 20, 2026",
    title: "Absolutely Beautiful!",
    review: "Casa de Flowers made my Valentine's Day so special! The arrangement was stunning and arrived perfectly fresh. My husband was speechless. Will definitely order again!",
    image: "/images/cart-pink-big-roses-round-bouquet.png"
  },
  {
    id: 2,
    name: "Jessica Reyes",
    location: "Cebu",
    rating: 5,
    date: "April 15, 2026",
    title: "Best Flower Shop in the Philippines!",
    review: "I have been choosing Casa de Flowers for my husband's birthday for the past 2 years. They are always on time and the flowers are extremely fresh and beautifully arranged.",
    image: "/images/bouquets-1.png"
  },
  {
    id: 3,
    name: "Anna Cruz",
    location: "Davao",
    rating: 5,
    date: "April 10, 2026",
    title: "Exceptional Quality and Service",
    review: "I am in love with the quality of service they provide. Their flowers truly speak luxury and elegance. The packaging is also gorgeous!",
    image: "/images/cart-pinkvioletwhitemix-round-basket-flowers.png"
  },
  {
    id: 4,
    name: "John dela Cruz",
    location: "Manila",
    rating: 5,
    date: "April 5, 2026",
    title: "Perfect for Special Occasions",
    review: "Ordered a surprise bouquet for my mom's birthday and she absolutely loved it! The delivery was on time and the flowers were fresh and beautiful. Highly recommend!",
    image: "/images/cart-red-elegant-big-round-bouquet.png"
  },
  {
    id: 5,
    name: "Sarah Lim",
    location: "Cebu",
    rating: 5,
    date: "March 28, 2026",
    title: "Amazing Wedding Flowers!",
    review: "Casa de Flowers did our wedding flowers and they exceeded all expectations! Every arrangement was perfect and exactly what we envisioned. Thank you so much!",
    image: "/images/bridal-1.png"
  },
  {
    id: 6,
    name: "Michael Tan",
    location: "Manila",
    rating: 4,
    date: "March 20, 2026",
    title: "Great Quality, Fast Delivery",
    review: "Ordered same-day delivery and was impressed by how fast they delivered. The flowers were fresh and the arrangement was lovely. Will order again!",
    image: "/images/bouquets-2.png"
  },
];

function Stars({ rating }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{ color: star <= rating ? "#8B6914" : "#d1d5db", fontSize: "16px" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Reviews() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", location: "", rating: 5, title: "", review: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main style={{ paddingTop: "120px" }}>
      {/* Header */}
      <section className="text-center py-16 px-6">
        <h1 className="text-3xl tracking-widest font-light mb-4" style={{ color: "#8B6914" }}>
          CUSTOMER REVIEWS
        </h1>
        <p className="text-sm text-gray-400 mb-8">
          What our customers say about us
        </p>

        {/* Stats */}
        <div className="flex justify-center gap-12 mb-8">
          <div>
            <p className="text-3xl font-light" style={{ color: "#8B6914" }}>4.9</p>
            <Stars rating={5} />
            <p className="text-xs text-gray-400 mt-1">Average Rating</p>
          </div>
          <div>
            <p className="text-3xl font-light" style={{ color: "#8B6914" }}>500+</p>
            <p className="text-xs text-gray-400 mt-1">Happy Customers</p>
          </div>
          <div>
            <p className="text-3xl font-light" style={{ color: "#8B6914" }}>98%</p>
            <p className="text-xs text-gray-400 mt-1">Would Recommend</p>
          </div>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition"
        >
          WRITE A REVIEW
        </button>
      </section>

      {/* Review Form */}
      {showForm && (
        <section className="max-w-2xl mx-auto px-6 mb-12">
          <div className="bg-gray-50 p-8">
            <h2 className="text-sm tracking-widest font-bold mb-6" style={{ color: "#8B6914" }}>
              WRITE YOUR REVIEW
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-gray-400 tracking-widest">NAME</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 tracking-widest">LOCATION</label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-xs text-gray-400 tracking-widest">REVIEW TITLE</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
              />
            </div>
            <div className="mb-6">
              <label className="text-xs text-gray-400 tracking-widest">YOUR REVIEW</label>
              <textarea
                name="review"
                value={form.review}
                onChange={handleChange}
                rows={4}
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1 resize-none"
              />
            </div>
            <button className="bg-amber-800 text-white px-8 py-3 text-xs tracking-widest hover:bg-amber-900 transition">
              SUBMIT REVIEW
            </button>
          </div>
        </section>
      )}

      {/* Reviews Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="border border-gray-100 p-6">
              <Stars rating={review.rating} />
              <h3 className="text-sm font-medium text-gray-800 mt-3 mb-2">{review.title}</h3>
              <p className="text-sm text-gray-500 italic leading-relaxed mb-4">
                "{review.review}"
              </p>
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">{review.name}</p>
                  <p className="text-xs text-gray-400">· {review.location}</p>
                </div>
                <p className="text-xs text-gray-300">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Reviews;