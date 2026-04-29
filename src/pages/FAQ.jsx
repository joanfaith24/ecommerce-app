
import { useState } from "react";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { q: "Can I select any arrangement online from the website?", a: "Yes! You can browse and order any arrangement directly from our website. Simply add to cart and proceed to checkout." },
    { q: "Can you deliver on the same day of the order?", a: "Yes, we offer same-day delivery for orders placed before 12:00 PM." },
    { q: "Are you a flower shop located in the Philippines?", a: "Yes! We have boutiques in Manila, Cebu, and Davao." },
    { q: "What types of flowers do you offer?", a: "We offer fresh flowers, bouquets, luxury arrangements, roses, bridal flowers, plants and more." },
    { q: "Can I place an order from any country?", a: "Yes, we accept international orders. Please contact us for details on international delivery." },
    { q: "What payment methods do you accept?", a: "We accept GCash, Maya, Visa, Mastercard, and Cash on Delivery." },
    { q: "Can I send flowers on weekends and public holidays?", a: "Yes! We deliver 7 days a week including public holidays." },
    { q: "How do I care for my flowers?", a: "Keep flowers in a cool place away from direct sunlight. Change the water every 2 days and trim the stems at an angle." },
    { q: "Can I customize my flower arrangement?", a: "Absolutely! Contact us directly and our florists will create a bespoke arrangement just for you." },
    { q: "What if I'm not happy with my order?", a: "Your satisfaction is our priority. Contact us within 24 hours of delivery and we'll make it right." },
  ];

  return (
    <main style={{ paddingTop: "120px" }}>
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl tracking-widest font-light text-center mb-4" style={{ color: "#8B6914" }}>
          FAQS
        </h1>
        <p className="text-sm text-gray-400 text-center italic mb-12">
          We are dedicated to offering you the finest flower delivery service. If you don't find your answer here, please contact us.
        </p>

        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-gray-100">
            <button
              onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              className="w-full flex items-center justify-between py-5 text-left"
            >
              <span className="text-sm text-gray-600">{faq.q}</span>
              <span className="text-gray-400 text-xl ml-4">{activeIndex === i ? "−" : "+"}</span>
            </button>
            {activeIndex === i && (
              <p className="text-sm text-gray-400 pb-5 leading-relaxed">{faq.a}</p>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}

export default FAQ;
