import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaTwitter, FaTiktok } from "react-icons/fa";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#1a1a1a", color: "#d4d4d4" }} className="mt-20">

      <style>{`
        .payment-grid {
          display: flex;
          flex-direction: row;
          gap: 4px;
        }
      @media (max-width: 640px) {
        .payment-grid {
          flex-direction: row !important;
          flex-wrap: no-wrap;
          gap: 6px;
        }
        .payment-grid > div {
          flex: 1;
          min-width: 60px;
          font-size: 7px;
          padding: 4px 4px !important;
          justify-content: center;
        }
      }

        .footer-grid {
          display: grid;
          grid-template-columns: 3fr 1fr 1fr 1fr 1fr;
          gap: 60px;
          padding: 48px 30px;
        }
        .footer-brand {
          grid-column: span 1;
        }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr 1fr !important;
          }
          .footer-brand {
            grid-column: 1 / -1 !important;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            padding: 30px 30px !important;
          }
          .footer-brand {
            grid-column: 1 / -1 !important;
          }
        }
      `}</style>

      {/* Main Footer */}
      <div className="footer-grid">
        {/* Column 1 - Brand — full width on mobile */}
        <div className="footer-brand">
          <h2 className="text-xl tracking-widest font-light mb-4 text-center"
            style={{ color: "#c9a84c", fontFamily: "Georgia, serif" }}>
            CASA <span className="text-sm">de</span> FLOWERS
          </h2>
          <div className="h-px mb-5" style={{ backgroundColor: "#c9a84c" }} />
          <p className="text-sm leading-relaxed mb-3" style={{ color: "#9a9a9a" }}>
            Nestled in the heart of the city, Casa de Flowers is an elegant boutique flower shop offering the finest fresh blooms curated just for you.
          </p>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "#9a9a9a" }}>
            With same-day delivery and a handpicked selection of luxury arrangements, we make it effortless to find the perfect flowers tailored to your taste.
          </p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com" target="_blank" style={{ border: "1px solid #444", color: "#c9a84c" }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xl">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com" target="_blank" style={{ border: "1px solid #444", color: "#c9a84c" }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xl">
              <FaInstagram />
            </a>
            <a href="https://www.twitter.com" target="_blank" style={{ border: "1px solid #444", color: "#c9a84c" }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xl">
              <FaTwitter/>
            </a>
            <a href="https://t.me/casadeflowers" target="_blank" style={{ border: "1px solid #444", color: "#c9a84c" }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xl">
              <FaTelegram />
            </a>
            <a href="https://wa.me/639171234567" target="_blank" style={{ border: "1px solid #444", color: "#c9a84c" }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xl">
              <FaWhatsapp />
            </a>
            <a href="https://www.tiktok.com" target="_blank" style={{ border: "1px solid #444", color: "#c9a84c" }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xl">
              <FaTiktok/>
            </a>
          </div>
              {/* Payment Options */}
        <div className="flex flex-wrap gap-1 mt-8">
          <h4 className="text-xs tracking-wide font-bold mb-1 mt-2 mr-3" style={{ color: "#c9a84c" }}>PAYMENT OPTIONS</h4>
        
          <div className="payment-grid">
            {["Visa", "Paypal", "GCash", "Maya"].map((pay) => (
              <div key={pay}
                className="flex justify-items-start gap-4 py-2 px-2 rounded text-sm"
                style={{ backgroundColor: "#2a2a2a", color: "#777" }}>
                <span>💳</span>
                <span>{pay}</span>
              </div>
            ))}
          </div>
        </div>
        </div>

        {/* Categories */}
        <div >
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>CATEGORIES</h4>
          <Link
            to="/shop/bouquets"
            className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">
            Bouquets
          </Link>
          <Link to="/shop/balloons" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Balloons</Link>
          <Link to="/shop/home-decor" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Home Decor</Link>
        </div>

        {/* Events */}
        <div>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>EVENTS</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <Link to="/shop/anniversary" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Anniversary</Link>
          <Link to="/shop/valentines" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Valentines</Link>
          <Link to="/shop/birthdays" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Birthdays</Link>
          <Link to="/shop/christmas" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Christmas</Link>
          <Link to="/shop/opening" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Opening</Link>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>NAVIGATION</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <Link to="/about" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">About Us</Link>
          <Link to="/locations" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Location</Link>
          <Link to="/delivery" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Delivery</Link>
          <Link to="/faq" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">FAQ's</Link>
          <Link to="/privacy" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Privacy Policy</Link>
          <Link to="/terms" className="block text-sm mb-3 text-[#9a9a9a] hover:text-[#c9a84c] transition-colors duration-100">Terms & Conditions</Link>
        </div>

        {/* Store Hours + Contact */}
        <div>
          <h4 className="text-xs tracking-widest font-bold mb-4 mt-2" style={{ color: "#c9a84c" }}>STORE HOURS</h4>
          <div className="w-8 h-px mb-2" style={{ backgroundColor: "#333" }} />
          <p className="text-sm mb-1" style={{ color: "#9a9a9a" }}>Mon - Sun</p>
          <p className="text-sm mb-6" style={{ color: "#9a9a9a" }}>8:00 AM - 8:00 PM</p>
          <h4 className="text-xs tracking-widest font-bold mb-1 mt-8" style={{ color: "#c9a84c" }}>CONTACT</h4>
          <div className="w-8 h-px mb-4" style={{ backgroundColor: "#333" }} />
          <a href="tel:+6328123456" className="block text-sm mb-2" style={{ color: "#9a9a9a" }}>+63 2 8123 4567</a>
          <a href="mailto:order@casadeflowers.ph" className="block text-sm mb-2" style={{ color: "#9a9a9a" }}>order@casadeflowers.ph</a>
          <a href="https://wa.me/639171234567" className="block text-sm" style={{ color: "#9a9a9a" }}>WhatsApp Us</a>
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
