import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { products } from "../data/products.js";

const megaMenus = {
  Categories: {
    items: [
      { label: "Bouquets", path: "/shop/bouquets" },
      { label: "Basket", path: "/shop/basket" },
      { label: "Vase", path: "/shop/vase" },
    ],
    banner: {
      title: "Fresh From Nature",
      subtitle: "Handpicked blooms crafted into stunning arrangements for every taste.",
      image: "/images/balloons-4.png",
    },
  },
  Occasions: {
    items: [
      { label: "Anniversary Flowers", path: "/shop/anniversary-flowers" },
      { label: "Birthday Flowers", path: "/shop/birthday-flowers" },
      { label: "Balloons", path: "/shop/balloons" },
    ],
    banner: {
      title: "Celebrate Every Moment",
      subtitle: "Make every occasion unforgettable with our curated floral gifts.",
      image: "/images/balloons-1.png",
    },
  },
  Events: {
    items: [
      { label: "Weddings", path: "/shop/weddings" },
      { label: "Special Events", path: "/shop/special-events" },
      { label: "Valentine's Day", path: "/shop/valentines-day" },
    ],
    banner: {
      title: "Events in Full Bloom",
      subtitle: "Elegant floral designs to elevate your special events and ceremonies.",
      image: "/images/balloons-2.png",
    },
  },
  "Limited Editions": {
    items: [
      { label: "Terrarium", path: "/shop/terrarium" },
      { label: "Home Decor", path: "/shop/home-decor" },
      { label: "Gift Sets", path: "/shop/gift-sets" },
    ],
    banner: {
      title: "Rare & Exclusive",
      subtitle: "One-of-a-kind pieces designed for those who appreciate the extraordinary.",
      image: "/images/balloons-3.png",
    },
  },
  Seasons: {
    items: [
      { label: "Valentine's Day", path: "/shop/valentines" },
      { label: "Christmas Season", path: "/shop/christmas" },
      { label: "Spring Season", path: "/shop/spring" },
    ],
    banner: {
      title: "Blooms for Every Season",
      subtitle: "From romantic Valentine's blooms to festive Christmas arrangements — we have the perfect flowers for every time of year.",
      image: "/images/balloons-3.png",
    },
  },
  "Contact Us": {
    items: [],
    banner: null,
    contact: {
      email: "order@casadeflowers.ph",
      whatsapp: "639171234567",
      instagram: "https://instagram.com/casadeflowers",
      facebook: "https://facebook.com/casadeflowers",
      telegram: "https://t.me/casadeflowers",
      phone: "+63 2 8123 4567",
    },
  },
};

const contactCardStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "16px",
  border: "1px solid #f3f4f6",
  borderRadius: "4px",
  textDecoration: "none",
  transition: "border-color 0.2s ease",
  cursor: "pointer",
};

function Navbar({ isHome }) {
  const { totalItems, wishlist, setSelectedCountry } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedLang, setSelectedLang] = useState({ code: "PH", flag: "🇵🇭", name: "Philippines" });
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  const navigate = useNavigate();

  const handleSearchInput = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length >= 1) {
      setTimeout(() => {
        const matches = products
          .filter((p) =>
            p.name.toLowerCase().includes(val.toLowerCase()) ||
            p.category.toLowerCase().includes(val.toLowerCase())
          )
          .slice(0, 6);
        setSuggestions(matches);
      }, 500);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
      setSuggestions([]);
    }
  };

  const languages = [
    { code: "PH", flag: "🇵🇭", name: "Philippines" },
    { code: "US", flag: "🇺🇸", name: "United States" },
    { code: "AE", flag: "🇦🇪", name: "UAE" },
    { code: "SA", flag: "🇸🇦", name: "Saudi Arabia" },
    { code: "KW", flag: "🇰🇼", name: "Kuwait" },
    { code: "UK", flag: "🇬🇧", name: "United Kingdom" },
    { code: "SG", flag: "🇸🇬", name: "Singapore" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !activeMenu;

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        backgroundColor: isTransparent ? "transparent" : "white",
        borderBottom: isTransparent ? "none" : "1px solid #f3f4f6",
        transition: "all 0.4s ease",
        boxShadow: isTransparent ? "none" : "0 1px 8px rgba(0,0,0,0.06)",
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3">

        {/* Left - Language Selector */}
        <div className="relative w-32">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className={`flex items-center gap-1 text-sm ${isTransparent ? "text-white" : "text-gray-600"}`}
          >
            <span>{selectedLang.flag} {selectedLang.code}</span>
            <span>▾</span>
          </button>
          {langOpen && (
            <div className="absolute top-8 left-0 bg-white border border-gray-100 shadow-lg z-50 w-36">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => { setSelectedLang(lang); setSelectedCountry(lang.code); setLangOpen(false); }}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-amber-800 hover:bg-gray-50 w-full text-left"
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center - Logo */}
        <Link to="/" className="text-center">
          <h1
            className="flex items-center justify-center gap-1"
            style={{
              color: isTransparent ? "white" : "#8B6914",
              fontFamily: "'Nunito', sans-serif",
              fontSize: "clamp(0.9rem, 3.5vw, 2.8rem)",
              letterSpacing: "0.05em",
              fontWeight: "300",
              lineHeight: "1",
              transition: "all 0.4s ease",
            }}
          >
            CASA
            <span style={{ fontSize: "clamp(0.5rem, 1vw, 1rem)", letterSpacing: "0.15em", fontWeight: "400" }}>
              DE
            </span>
            FLOWERS
          </h1>
        </Link>

        {/* Right - Icons */}
        <div className="flex items-center gap-3 w-32 justify-end">
          <button onClick={() => setSearchOpen(!searchOpen)}>
            <svg className="w-4 h-4 md:w-5 md:h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <Link to="/wishlist" className="relative hidden md:block">
            <svg className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{wishlist.length}</span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <svg className="w-4 h-4 md:w-5 md:h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{totalItems}</span>
            )}
          </Link>

          <Link to="/login" className="hidden md:block">
            <svg className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-5 h-5"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="px-6 py-3 border-b border-gray-100 bg-white" style={{ position: "relative" }}>
          <input
            type="text"
            placeholder="Search for flowers..."
            value={searchQuery}
            onChange={handleSearchInput}
            onKeyDown={handleSearch}
            className="w-full p-2 border border-gray-300 focus:outline-none focus:border-amber-800 text-sm"
            autoFocus
          />
          {suggestions.length > 0 && (
            <div style={{
              position: "absolute",
              top: "100%",
              left: "24px",
              right: "24px",
              backgroundColor: "white",
              border: "1px solid #f3f4f6",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              zIndex: 100,
              maxHeight: "320px",
              overflowY: "auto",
            }}>
              {suggestions.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    navigate(`/product/${product.id}`);
                    setSearchOpen(false);
                    setSearchQuery("");
                    setSuggestions([]);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 16px",
                    cursor: "pointer",
                    borderBottom: "1px solid #f9f9f9",
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fdf8f2"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "white"}
                >
                  <img src={product.image} alt={product.name}
                    style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "2px" }} />
                  <div>
                    <p style={{ fontSize: "13px", color: "#374151" }}>{product.name}</p>
                    <p style={{ fontSize: "11px", color: "#8B6914" }}>{product.category}</p>
                  </div>
                  <p style={{ fontSize: "12px", color: "#6b7280", marginLeft: "auto" }}>
                    PHP {product.price.toLocaleString()}
                  </p>
                </div>
              ))}
              <div
                onClick={() => {
                  navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
                  setSearchOpen(false);
                  setSuggestions([]);
                }}
                style={{
                  padding: "12px 16px",
                  textAlign: "center",
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                  color: "#8B6914",
                  cursor: "pointer",
                  borderTop: "1px solid #f3f4f6",
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fdf8f2"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "white"}
              >
                VIEW ALL RESULTS FOR "{searchQuery.toUpperCase()}"
              </div>
            </div>
          )}
        </div>
      )}

      {/* Desktop Nav */}
      <nav
        className="hidden md:flex items-center justify-center gap-10 px-6 py-2"
        style={{ borderTop: isTransparent ? "1px solid rgba(255,255,255,0.2)" : "1px solid #f3f4f6" }}
      >
        {Object.keys(megaMenus).map((label) => (
          <button
            key={label}
            onMouseEnter={() => setActiveMenu(label)}
            className="flex items-center gap-1 text-sm tracking-wide hover:text-amber-800 transition whitespace-nowrap"
            style={{ color: isTransparent ? "white" : "#374151", background: "none", border: "none", cursor: "pointer" }}
          >
            {label}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        ))}
      </nav>

      {/* Mega Dropdown */}
      {activeMenu && (
        <div
          className="hidden md:flex"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            backgroundColor: "white",
            borderTop: "1px solid #f3f4f6",
            borderBottom: "1px solid #f3f4f6",
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            zIndex: 40,
            height: megaMenus[activeMenu].contact ? "auto" : "260px",
          }}
        >
          {megaMenus[activeMenu].contact ? (
            // Contact Panel
            <div style={{ padding: "32px 40px", display: "flex", gap: "24px", width: "100%" }}>
              <div style={{ width: "180px", flexShrink: 0 }}>
                <p className="text-xs tracking-widest font-semibold mb-3" style={{ color: "#8B6914" }}>CONTACT US</p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Reach us through any of these channels and we'll get back to you shortly.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", flex: 1 }}>

                <a href={`mailto:${megaMenus[activeMenu].contact.email}`}
                  onClick={() => setActiveMenu(null)} style={contactCardStyle}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#8B6914"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f3f4f6"}>
                  <svg width="20" height="20" fill="none" stroke="#8B6914" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <p style={{ fontSize: "11px", color: "#8B6914", letterSpacing: "0.1em", marginBottom: "2px" }}>EMAIL</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>{megaMenus[activeMenu].contact.email}</p>
                  </div>
                </a>

                <a href={`https://wa.me/${megaMenus[activeMenu].contact.whatsapp}`}
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setActiveMenu(null)} style={contactCardStyle}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#25D366"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f3f4f6"}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <div>
                    <p style={{ fontSize: "11px", color: "#25D366", letterSpacing: "0.1em", marginBottom: "2px" }}>WHATSAPP</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>Chat with us</p>
                  </div>
                </a>

                <a href={megaMenus[activeMenu].contact.instagram}
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setActiveMenu(null)} style={contactCardStyle}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#E1306C"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f3f4f6"}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#E1306C">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <div>
                    <p style={{ fontSize: "11px", color: "#E1306C", letterSpacing: "0.1em", marginBottom: "2px" }}>INSTAGRAM</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>@casadeflowers</p>
                  </div>
                </a>

                <a href={megaMenus[activeMenu].contact.facebook}
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setActiveMenu(null)} style={contactCardStyle}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#1877F2"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f3f4f6"}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <div>
                    <p style={{ fontSize: "11px", color: "#1877F2", letterSpacing: "0.1em", marginBottom: "2px" }}>FACEBOOK</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>Casa de Flowers</p>
                  </div>
                </a>

                <a href={megaMenus[activeMenu].contact.telegram}
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setActiveMenu(null)} style={contactCardStyle}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#0088cc"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f3f4f6"}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#0088cc">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  <div>
                    <p style={{ fontSize: "11px", color: "#0088cc", letterSpacing: "0.1em", marginBottom: "2px" }}>TELEGRAM</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>@casadeflowers</p>
                  </div>
                </a>

                <a href={`tel:${megaMenus[activeMenu].contact.phone}`}
                  onClick={() => setActiveMenu(null)} style={contactCardStyle}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#8B6914"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f3f4f6"}>
                  <svg width="20" height="20" fill="none" stroke="#8B6914" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p style={{ fontSize: "11px", color: "#8B6914", letterSpacing: "0.1em", marginBottom: "2px" }}>CALL US</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>{megaMenus[activeMenu].contact.phone}</p>
                  </div>
                </a>

              </div>
            </div>
          ) : (
            // Regular Shop Dropdown
            <>
              <div style={{
                width: "260px",
                padding: "32px 40px",
                borderRight: "1px solid #f3f4f6",
                flexShrink: 0,
                backgroundColor: "#f5ebe0",
              }}>
                <p className="text-xs tracking-widest font-semibold mb-6" style={{ color: "#8B6914" }}>
                  {activeMenu.toUpperCase()}
                </p>
                {megaMenus[activeMenu].items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setActiveMenu(null)}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = "#ecdcc8";
                      setHoveredItem(item);
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      setHoveredItem(null);
                    }}
                    className="block text-sm text-gray-600 hover:text-amber-800 transition mb-2 tracking-wide"
                    style={{ padding: "8px 12px", borderRadius: "4px", backgroundColor: "transparent", transition: "all 0.2s ease" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                {/* Base image */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url(${megaMenus[activeMenu].banner.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }} />
                {/* Hover image */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: hoveredItem?.image ? `url(${hoveredItem.image})` : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: hoveredItem ? 1 : 0,
                  transition: "opacity 0.5s ease-in-out",
                }} />
                {/* Overlay */}
                <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.38)" }} />
                {/* Text */}
                <div style={{ position: "absolute", bottom: "32px", left: "48px", right: "48px", zIndex: 1 }}>
                  <p style={{ color: "#f5e6c8", fontSize: "11px", letterSpacing: "0.2em", marginBottom: "8px" }}>
                    CASA DE FLOWERS
                  </p>
                  <h2 style={{ color: "white", fontSize: "1.6rem", fontWeight: "300", letterSpacing: "0.15em", fontFamily: "'Nunito', sans-serif", marginBottom: "8px", textTransform: "uppercase" }}>
                    {hoveredItem?.title || megaMenus[activeMenu].banner.title}
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", maxWidth: "480px", lineHeight: "1.6", marginBottom: "16px" }}>
                    {hoveredItem?.subtitle || megaMenus[activeMenu].banner.subtitle}
                  </p>
                  <Link
                    to={hoveredItem?.path || "/shop"}
                    onClick={() => setActiveMenu(null)}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#a67c20"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#8B6914"}
                    style={{ display: "inline-block", backgroundColor: "#8B6914", color: "white", fontSize: "11px", letterSpacing: "0.2em", padding: "10px 24px", textDecoration: "none", transition: "background-color 0.2s ease" }}
                  >
                    SHOP NOW
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex flex-col gap-2">
          {Object.keys(megaMenus).map((label) => (
            <div key={label}>
              <button
                onClick={() => setMobileExpanded(mobileExpanded === label ? null : label)}
                className="flex items-center justify-between w-full text-sm tracking-wide text-gray-700 hover:text-amber-800 transition py-2"
              >
                {label}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d={mobileExpanded === label ? "M18 15l-6-6-6 6" : "M6 9l6 6 6-6"} />
                </svg>
              </button>
              {mobileExpanded === label && (
                <div className="pl-4 flex flex-col gap-2 mb-2">
                  {megaMenus[label].items.map((item) => (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => { setMenuOpen(false); setMobileExpanded(null); }}
                      className="text-sm text-gray-500 hover:text-amber-800 transition py-1"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
