
function Terms() {
  return (
    <main style={{ paddingTop: "120px" }}>
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl tracking-widest font-light text-center mb-12" style={{ color: "#8B6914" }}>
          TERMS & CONDITIONS
        </h1>
        <div className="space-y-8 text-sm text-gray-500 leading-relaxed">
          {[
            { title: "Acceptance of Terms", content: "By accessing and using the Casa de Flowers website, you accept and agree to be bound by these Terms and Conditions." },
            { title: "Orders & Payment", content: "All orders are subject to availability. We reserve the right to refuse or cancel any order. Payment must be made in full before delivery." },
            { title: "Delivery Policy", content: "We strive to deliver all orders on time. However, delays may occur due to circumstances beyond our control. We are not liable for late deliveries caused by incorrect addresses or recipient unavailability." },
            { title: "Cancellation Policy", content: "Orders may be cancelled up to 24 hours before the scheduled delivery time for a full refund. Cancellations made less than 24 hours before delivery are non-refundable." },
            { title: "Substitution Policy", content: "In rare cases where specific flowers are unavailable, we may substitute with flowers of equal or greater value while maintaining the overall style and color scheme." },
            { title: "Intellectual Property", content: "All content on this website, including images, text, and logos, is the property of Casa de Flowers and is protected by copyright law." },
            { title: "Contact Us", content: "For any questions regarding these Terms & Conditions, please contact us at info@casadeflowers.ph." },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-xs tracking-widest font-bold mb-3" style={{ color: "#8B6914" }}>
                {section.title.toUpperCase()}
              </h2>
              <p>{section.content}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Terms;
