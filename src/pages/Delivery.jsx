
function Delivery() {
  return (
    <main style={{ paddingTop: "120px" }}>
      {/* Header */}
      <section className="text-center py-16 px-6">
        <h1 className="text-3xl tracking-widest font-light mb-4" style={{ color: "#8B6914" }}>
          DELIVERY INFORMATION
        </h1>
        <p className="text-sm text-gray-400 max-w-xl mx-auto">
          We deliver fresh flowers across the Philippines with care and precision.
        </p>
      </section>

      {/* Delivery Options */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: "⚡", title: "SAME DAY DELIVERY", desc: "Order before 12:00 PM and receive your flowers the same day. Available in Manila, Cebu, and Davao.", price: "PHP 150" },
            { icon: "📅", title: "SCHEDULED DELIVERY", desc: "Choose your preferred delivery date and time. Available up to 30 days in advance.", price: "PHP 100" },
            { icon: "🚀", title: "EXPRESS DELIVERY", desc: "Need flowers urgently? Our express delivery ensures your order arrives within 2-3 hours.", price: "PHP 250" },
          ].map((option) => (
            <div key={option.title} className="text-center p-8 border border-gray-100">
              <div className="text-4xl mb-4">{option.icon}</div>
              <h3 className="text-xs tracking-widest font-bold mb-3" style={{ color: "#8B6914" }}>
                {option.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{option.desc}</p>
              <p className="text-sm font-medium" style={{ color: "#8B6914" }}>{option.price}</p>
            </div>
          ))}
        </div>

        {/* Coverage Areas */}
        <div className="bg-gray-50 p-8 mb-12">
          <h2 className="text-xl tracking-widest font-light mb-6 text-center" style={{ color: "#8B6914" }}>
            DELIVERY COVERAGE
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { city: "MANILA", areas: ["Makati", "BGC", "Quezon City", "Pasig", "Mandaluyong", "San Juan", "Paranaque", "Las Pinas"] },
              { city: "CEBU", areas: ["Cebu City", "Mandaue", "Lapu-Lapu", "Talisay", "Consolacion", "Liloan"] },
              { city: "DAVAO", areas: ["Davao City", "Tagum", "Digos", "Mati", "Panabo"] },
            ].map((loc) => (
              <div key={loc.city}>
                <h3 className="text-xs tracking-widest font-bold mb-3" style={{ color: "#8B6914" }}>
                  {loc.city}
                </h3>
                {loc.areas.map((area) => (
                  <p key={area} className="text-sm text-gray-500 mb-1">· {area}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Policy */}
        <div>
          <h2 className="text-xl tracking-widest font-light mb-6" style={{ color: "#8B6914" }}>
            DELIVERY POLICY
          </h2>
          <div className="space-y-4">
            {[
              { q: "What if I'm not home during delivery?", a: "Our delivery team will contact you before arriving. If you're unavailable, we can leave the flowers with a neighbor or reschedule at no extra charge." },
              { q: "Can I track my order?", a: "Yes! Once your order is dispatched, you'll receive an SMS with tracking information." },
              { q: "What if my flowers arrive damaged?", a: "We guarantee the freshness and quality of all our flowers. If you're not satisfied, contact us within 24 hours and we'll replace your order." },
              { q: "Do you deliver on holidays?", a: "Yes! We deliver 7 days a week including public holidays. Note that holiday surcharges may apply." },
            ].map((item) => (
              <div key={item.q} className="border-b border-gray-100 pb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">{item.q}</p>
                <p className="text-sm text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Delivery;
