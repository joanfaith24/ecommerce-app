import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#1a1a1a", color: "#d4d4d4" }} className="mt-20">

      {/* Main Footer */}
      <div className="flex flex-row gap-8 px-8 py-8">

        {/* Column 1 - Brand */}
        <div style={{ flex: 2, minWidth: 0 }}>
          <h2 className="text-xl tracking-widest font-light mb-4 text-center" style={{ color: "#c9a84c", fontFamily: "Georgia, serif" }}>
            CASA <span className="text-sm">de</span> FLOWERS
          </h2>
          <div className="h-px mb-5" style={{ backgroundColor: "#c9a84c" }} />
          <p className="text-sm leading-relaxed mb-3 text-justify" style={{ color: "#9a9a9a" }}>
            Nestled in the heart of the city, Casa de Flowers is an elegant boutique flower shop offering the finest fresh blooms curated just for you. From grand celebrations to quiet expressions of love, we bring beauty to every moment.
          </p>
          <p className="text-sm leading-relaxed mb-6 text-justify" style={{ color: "#9a9a9a" }}>
            With same-day delivery and a handpicked selection of luxury arrangements, we make it effortless to find the perfect flowers tailored to your taste, occasion, and style.
          </p>
          <div className="flex gap-3">
            <a href="#" style={{ border: "1px solid #444", color: "#9a9a9a" }} className="w-9 h-9 rounded-full flex items-center justify-center text-xs">Fb</a>
            <a href="#" style={{ border: "1px solid #444", color: "#9a9a9a" }} className="w-9 h-9 rounded-full flex items-center justify-center text-xs">Ig</a>
            <a href="#" style={{ border: "1px solid #444", color: "#9a9a9a" }} className="w-9 h-9 rounded-full flex items-center justify-center text-xs">WA</a>
            <a href="#" style={{ border: "1px solid #444", color: "#9a9a9a" }} className="w-9 h-9 rounded-full flex items-center justify-center text-xs">Tg</a>
          </div>
        </div>

        {/* Categories */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>CATEGORIES</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <Link to="/shop/bouquets" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Bouquets</Link>
          <Link to="/shop/balloons" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Balloons</Link>
          <Link to="/shop/home-decor" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Home Decor</Link>
        </div>

        {/* Events */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>EVENTS</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <Link to="/shop/anniversary" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Anniversary</Link>
          <Link to="/shop/valentines" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Valentines</Link>
          <Link to="/shop/birthdays" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Birthdays</Link>
          <Link to="/shop/christmas" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Christmas</Link>
          <Link to="/shop/opening" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Opening</Link>
        </div>

        {/* Navigation */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>NAVIGATION</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <Link to="/" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Home</Link>
          <Link to="/shop" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Shop</Link>
          <Link to="/about" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>About Us</Link>
          <Link to="/locations" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Location</Link>
          <Link to="/delivery" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Delivery</Link>
          <Link to="/faq" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>FAQ's</Link>
          <Link to="/privacy" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Privacy Policy</Link>
          <Link to="/terms" className="block text-sm mb-3" style={{ color: "#9a9a9a" }}>Terms & Conditions</Link>
        </div>

        {/* Store Hours + Contact */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>STORE HOURS</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <p className="text-sm mb-1" style={{ color: "#9a9a9a" }}>Mon - Sun</p>
          <p className="text-sm mb-6" style={{ color: "#9a9a9a" }}>8:00 AM - 8:00 PM</p>

          <h4 className="text-xs tracking-widest font-bold mb-4 mt-4" style={{ color: "#c9a84c" }}>CONTACT</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <a href="tel:+6328123456" className="block text-sm mb-2" style={{ color: "#9a9a9a" }}>+63 2 8123 4567</a>
          <a href="mailto:order@casadeflowers.ph" className="block text-sm mb-2" style={{ color: "#9a9a9a" }}>order@casadeflowers.ph</a>
          <a href="https://wa.me/639171234567" className="block text-sm" style={{ color: "#9a9a9a" }}>WhatsApp Us</a>
        </div>

        {/* Payment Options */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>PAYMENT OPTIONS</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <div className="flex flex-col gap-2">
            {[
              { icon: "💳", label: "Visa" },
              { icon: "💳", label: "Mastercard" },
              { icon: "📱", label: "GCash" },
              { icon: "📱", label: "Maya" },
            ].map((pay) => (
              <div
                key={pay.label}
                className="flex items-center justify-center gap-2 py-3 rounded text-sm"
                style={{ backgroundColor: "#2a2a2a", color: "#777" }}>
                <span>{pay.icon}</span>
                <span>{pay.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="mx-8">
        <div className="w-full h-px" style={{ backgroundColor: "#2a2a2a" }} />
      </div>

      {/* Bottom Bar */}
      <div className="px-8 py-5">
        <p className="text-xs text-center" style={{ color: "#555" }}>
          © 2026 Casa De Flowers. All Rights Reserved
        </p>
      </div>

    </footer>
  );
}

export default Footer;