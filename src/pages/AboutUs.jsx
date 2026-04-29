
function AboutUs() {
  return (
    <main style={{ paddingTop: "120px" }}>
      {/* Hero */}
      <section style={{ position: "relative", height: "400px", overflow: "hidden" }}>
        <img
          src="/images/about-casa.png"
          alt="About Us"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.4)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <h1 style={{ color: "white", fontSize: "36px", letterSpacing: "0.3em", fontWeight: "300", fontFamily: "Georgia, serif" }}>
            ABOUT US
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl tracking-widest font-light mb-6" style={{ color: "#8B6914" }}>
          OUR STORY
        </h2>
        <p className="text-gray-500 leading-relaxed mb-6">
          Casa de Flowers was born from a deep love of nature's most beautiful creations. Founded in Manila, Philippines, we have been crafting bespoke floral arrangements that speak the language of emotions — celebrating life's most precious moments with elegance and artistry.
        </p>
        <p className="text-gray-500 leading-relaxed mb-6">
          From intimate birthdays to grand weddings, our expert florists pour their hearts into every arrangement. We believe that flowers are more than just blooms — they are expressions of love, gratitude, celebration, and comfort.
        </p>
        <p className="text-gray-500 leading-relaxed">
          Today, Casa de Flowers serves clients across Manila, Cebu, and Davao, delivering fresh, handcrafted arrangements that leave lasting impressions.
        </p>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl tracking-widest font-light text-center mb-12" style={{ color: "#8B6914" }}>
            OUR VALUES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🌸", title: "FRESHNESS", desc: "We source only the freshest blooms daily, ensuring every arrangement is vibrant and long-lasting." },
              { icon: "✨", title: "ELEGANCE", desc: "Every arrangement is crafted with meticulous attention to detail, reflecting our commitment to beauty." },
              { icon: "💝", title: "PASSION", desc: "Flowers are our passion. We pour love and creativity into every bouquet we create." },
            ].map((val) => (
              <div key={val.title} className="text-center p-8">
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="text-xs tracking-widest font-bold mb-3" style={{ color: "#8B6914" }}>{val.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl tracking-widest font-light text-center mb-12" style={{ color: "#8B6914" }}>
          OUR TEAM
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Maria Santos", role: "Head Florist & Founder", image: "/images/random-1.png" },
            { name: "Jessica Reyes", role: "Creative Director", image: "/images/random-2.png" },
            { name: "Anna Cruz", role: "Senior Florist", image: "/images/random-3.png" },
          ].map((member) => (
            <div key={member.name} className="text-center">
              <img
                src={member.image}
                alt={member.name}
                style={{ width: "100%", height: "300px", objectFit: "cover", display: "block", marginBottom: "16px" }}
              />
              <h3 className="text-sm font-medium text-gray-800">{member.name}</h3>
              <p className="text-xs text-gray-400 tracking-widest mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "10+", label: "Years of Experience" },
            { number: "50K+", label: "Happy Customers" },
            { number: "3", label: "Locations" },
            { number: "100+", label: "Flower Varieties" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-light mb-2" style={{ color: "#8B6914" }}>{stat.number}</p>
              <p className="text-xs tracking-widest text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default AboutUs;