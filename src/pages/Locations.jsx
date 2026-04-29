function Locations() {
  const locations = [
    {
      city: "Manila",
      address: "123 Flower Street, Makati City, Metro Manila",
      phone: "+63 2 8123 4567",
      mobile: "+63 917 123 4567",
      email: "manila@casadeflowers.ph",
      hours: "Mon-Sun: 8:00 AM - 8:00 PM",
      image: "/images/events-display-pushcart.png"
    },
    {
      city: "Cebu",
      address: "456 Petal Avenue, Cebu City, Cebu",
      phone: "+63 32 234 5678",
      mobile: "+63 918 234 5678",
      email: "cebu@casadeflowers.ph",
      hours: "Mon-Sun: 8:00 AM - 8:00 PM",
      image: "/images/events-table-setup-white-flowers.png"
    },
    {
      city: "Davao",
      address: "789 Bloom Road, Davao City, Davao del Sur",
      phone: "+63 82 345 6789",
      mobile: "+63 919 345 6789",
      email: "davao@casadeflowers.ph",
      hours: "Mon-Sun: 8:00 AM - 8:00 PM",
      image: "/images/events-opening-white-flowers.png"
    },
  ];

  return (
    <main style={{ paddingTop: "120px" }}>
      {/* Header */}
      <section className="text-center py-16 px-6">
        <h1 className="text-3xl tracking-widest font-light mb-4" style={{ color: "#8B6914" }}>
          OUR LOCATIONS
        </h1>
        <p className="text-sm text-gray-400 max-w-xl mx-auto">
          Visit us at any of our boutiques across the Philippines. We'd love to help you find the perfect arrangement!
        </p>
      </section>

      {/* Locations */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        {locations.map((loc, i) => (
          <div
            key={loc.city}
            className={`grid grid-cols-1 md:grid-cols-2 gap-0 mb-12 ${i % 2 !== 0 ? "md:grid-flow-dense" : ""}`}
          >
            {/* Image */}
            <div className={i % 2 !== 0 ? "md:col-start-2" : ""}>
              <img
                src={loc.image}
                alt={loc.city}
                style={{ width: "100%", height: "400px", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* Info */}
            <div
              className="bg-gray-50 flex items-center px-12 py-16"
              style={{ order: i % 2 !== 0 ? -1 : 0 }}
            >
              <div>
                <h2 className="text-2xl tracking-widest font-light mb-6" style={{ color: "#8B6914" }}>
                  {loc.city.toUpperCase()}
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs tracking-widest text-gray-400 mb-1">ADDRESS</p>
                    <p className="text-sm text-gray-600">{loc.address}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest text-gray-400 mb-1">PHONE</p>
                    <p className="text-sm text-gray-600">{loc.phone}</p>
                    <p className="text-sm text-gray-600">{loc.mobile}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest text-gray-400 mb-1">EMAIL</p>
                    <p className="text-sm text-gray-600">{loc.email}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-widest text-gray-400 mb-1">HOURS</p>
                    <p className="text-sm text-gray-600">{loc.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Delivery Info */}
      <section className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-2xl tracking-widest font-light mb-6" style={{ color: "#8B6914" }}>
          NATIONWIDE DELIVERY
        </h2>
        <p className="text-sm text-gray-500 max-w-xl mx-auto mb-8">
          Can't visit us? No problem! We offer nationwide delivery across the Philippines. Order online and we'll deliver fresh flowers straight to your door.
        </p>
        
          <a href="/shop"
          className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition inline-block"
        >
          SHOP NOW
        </a>
      </section>
    </main>
  );
}

export default Locations;