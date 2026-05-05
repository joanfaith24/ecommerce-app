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
{ label: "Valentine's Day", path: "/shop/valentines-day" },
{ label: "Christmas Season", path: "/shop/christmas-season" },
{ label: "Spring Season", path: "/shop/spring-season" },
    ],
    banner: {
      title: "Blooms for Every Season",
      subtitle:
        "From romantic Valentine's blooms to festive Christmas arrangements — we have the perfect flowers for every time of year.",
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
  const [mobileSearchActive, setMobileSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedLang, setSelectedLang] = useState({
    code: "PH",
    flag: "🇵🇭",
    name: "Philippines",
  });
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  const navigate = useNavigate();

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
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !activeMenu && !mobileSearchActive;

  const clearSearch = () => {
    setSearchOpen(false);
    setMobileSearchActive(false);
    setSearchQuery("");
    setSuggestions([]);
  };

  const handleSearchInput = (e) => {
    const val = e.target.value;
    setSearchQuery(val);

    if (val.trim().length >= 1) {
      const matches = products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(val.toLowerCase()) ||
            p.category.toLowerCase().includes(val.toLowerCase())
        )
        .slice(0, 6);

      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      clearSearch();
      setMenuOpen(false);
    }
  };

  const renderSuggestions = () =>
    suggestions.length > 0 && (
      <div
        style={{
          position: "absolute",
          top: "100%",
          left: 0,
          right: 0,
          backgroundColor: "white",
          border: "1px solid #f3f4f6",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          zIndex: 100,
          maxHeight: "320px",
          overflowY: "auto",
        }}
      >
        {suggestions.map((product) => (
          <div
            key={product.id}
            onClick={() => {
              navigate(`/product/${product.id}`);
              clearSearch();
              setMenuOpen(false);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 16px",
              cursor: "pointer",
              borderBottom: "1px solid #f9f9f9",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "40px",
                height: "40px",
                objectFit: "cover",
                borderRadius: "2px",
              }}
            />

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
            clearSearch();
            setMenuOpen(false);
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
        >
          VIEW ALL RESULTS FOR "{searchQuery.toUpperCase()}"
        </div>
      </div>
    );

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: isTransparent ? "transparent" : "white",
        borderBottom: isTransparent ? "none" : "1px solid #f3f4f6",
        transition: "all 0.4s ease",
        boxShadow: isTransparent ? "none" : "0 1px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div className="flex items-center justify-between px-4 md:px-6 py-3">
        <div className="relative w-24 md:w-32">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className={`flex items-center gap-1 text-sm ${
              isTransparent ? "text-white" : "text-gray-600"
            }`}
          >
            <span>
              {selectedLang.flag} {selectedLang.code}
            </span>
            <span>▾</span>
          </button>

          {langOpen && (
            <div className="absolute top-8 left-0 bg-white border border-gray-100 shadow-lg z-50 w-36">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSelectedLang(lang);
                    setSelectedCountry(lang.code);
                    setLangOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-amber-800 hover:bg-gray-50 w-full text-left"
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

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
            <span
              style={{
                fontSize: "clamp(0.5rem, 1vw, 1rem)",
                letterSpacing: "0.15em",
                fontWeight: "400",
              }}
            >
              DE
            </span>
            FLOWERS
          </h1>
        </Link>

        <div className="flex items-center gap-3 w-24 md:w-32 justify-end">
          <button className="hidden md:block" onClick={() => setSearchOpen(!searchOpen)}>
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          <Link to="/wishlist" className="relative">
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>

            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link to="/login" className="hidden sm:block">
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </Link>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <svg
              className="w-5 h-5"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Search Bar */}
      <div
        className="md:hidden"
        style={{
          position: "relative",
          width: "100%",
          backgroundColor: mobileSearchActive ? "white" : "transparent",
          borderTop: mobileSearchActive ? "1px solid #f3f4f6" : "1px solid transparent",
          transition: "background-color 0.25s ease, border-color 0.25s ease",
        }}
      >
        <div style={{ position: "relative", width: "100%" }}>
          <svg
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "18px",
              height: "18px",
              color: mobileSearchActive || !isTransparent ? "#8B6914" : "white",
              pointerEvents: "none",
              transition: "color 0.25s ease",
            }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>

          <input
  type="text"
  placeholder="Search for flowers..."
  value={searchQuery}
  onFocus={() => setMobileSearchActive(true)}
  onBlur={() => {
    if (!searchQuery.trim() && suggestions.length === 0) {
      setMobileSearchActive(false);
    }
  }}
  onChange={handleSearchInput}
  onKeyDown={handleSearch}
  className={`w-full py-3 pr-4 pl-12 border-0 focus:outline-none text-sm ${
    mobileSearchActive || !isTransparent
      ? "placeholder:text-gray-500"
      : "placeholder:text-white"
  }`}
  style={{
    borderRadius: 0,
    color: mobileSearchActive ? "#374151" : isTransparent ? "white" : "#374151",
    backgroundColor: "transparent",
    transition: "color 0.25s ease",
  }}
/>

        </div>

        {renderSuggestions()}
      </div>

      {/* Desktop Search Bar */}
      {searchOpen && (
        <div className="hidden md:block px-6 py-3 border-b border-gray-100 bg-white" style={{ position: "relative" }}>
          <input
            type="text"
            placeholder="Search for flowers..."
            value={searchQuery}
            onChange={handleSearchInput}
            onKeyDown={handleSearch}
            className="w-full p-2 border border-gray-300 focus:outline-none focus:border-amber-800 text-sm"
            autoFocus
          />

          {renderSuggestions()}
        </div>
      )}

      {/* Desktop Nav */}
      <nav
        className="hidden md:flex items-center justify-center gap-10 px-6 py-2"
        style={{
          borderTop: isTransparent ? "1px solid rgba(255,255,255,0.2)" : "1px solid #f3f4f6",
        }}
      >
        {Object.keys(megaMenus).map((label) => (
          <button
            key={label}
            onMouseEnter={() => setActiveMenu(label)}
            className="flex items-center gap-1 text-sm tracking-wide hover:text-amber-800 transition whitespace-nowrap"
            style={{
              color: isTransparent ? "white" : "#374151",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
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
            <div style={{ padding: "32px 40px", display: "flex", gap: "24px", width: "100%" }}>
              <div style={{ width: "180px", flexShrink: 0 }}>
                <p className="text-xs tracking-widest font-semibold mb-3" style={{ color: "#8B6914" }}>
                  CONTACT US
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Reach us through any of these channels and we'll get back to you shortly.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", flex: 1 }}>
                <a href={`mailto:${megaMenus[activeMenu].contact.email}`} onClick={() => setActiveMenu(null)} style={contactCardStyle}>
                  <span style={{ color: "#8B6914", fontSize: "20px" }}>✉</span>
                  <div>
                    <p style={{ fontSize: "11px", color: "#8B6914", letterSpacing: "0.1em", marginBottom: "2px" }}>EMAIL</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>{megaMenus[activeMenu].contact.email}</p>
                  </div>
                </a>

                <a href={`https://wa.me/${megaMenus[activeMenu].contact.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={() => setActiveMenu(null)} style={contactCardStyle}>
                  <span style={{ color: "#25D366", fontSize: "20px" }}>●</span>
                  <div>
                    <p style={{ fontSize: "11px", color: "#25D366", letterSpacing: "0.1em", marginBottom: "2px" }}>WHATSAPP</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>Chat with us</p>
                  </div>
                </a>

                <a href={megaMenus[activeMenu].contact.instagram} target="_blank" rel="noopener noreferrer" onClick={() => setActiveMenu(null)} style={contactCardStyle}>
                  <span style={{ color: "#E1306C", fontSize: "20px" }}>●</span>
                  <div>
                    <p style={{ fontSize: "11px", color: "#E1306C", letterSpacing: "0.1em", marginBottom: "2px" }}>INSTAGRAM</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>@casadeflowers</p>
                  </div>
                </a>

                <a href={megaMenus[activeMenu].contact.facebook} target="_blank" rel="noopener noreferrer" onClick={() => setActiveMenu(null)} style={contactCardStyle}>
                  <span style={{ color: "#1877F2", fontSize: "20px" }}>●</span>
                  <div>
                    <p style={{ fontSize: "11px", color: "#1877F2", letterSpacing: "0.1em", marginBottom: "2px" }}>FACEBOOK</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>Casa de Flowers</p>
                  </div>
                </a>

                <a href={megaMenus[activeMenu].contact.telegram} target="_blank" rel="noopener noreferrer" onClick={() => setActiveMenu(null)} style={contactCardStyle}>
                  <span style={{ color: "#0088cc", fontSize: "20px" }}>●</span>
                  <div>
                    <p style={{ fontSize: "11px", color: "#0088cc", letterSpacing: "0.1em", marginBottom: "2px" }}>TELEGRAM</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>@casadeflowers</p>
                  </div>
                </a>

                <a href={`tel:${megaMenus[activeMenu].contact.phone}`} onClick={() => setActiveMenu(null)} style={contactCardStyle}>
                  <span style={{ color: "#8B6914", fontSize: "20px" }}>☎</span>
                  <div>
                    <p style={{ fontSize: "11px", color: "#8B6914", letterSpacing: "0.1em", marginBottom: "2px" }}>CALL US</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>{megaMenus[activeMenu].contact.phone}</p>
                  </div>
                </a>
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  width: "260px",
                  padding: "32px 40px",
                  borderRight: "1px solid #f3f4f6",
                  flexShrink: 0,
                  backgroundColor: "#f5ebe0",
                }}
              >
                <p className="text-xs tracking-widest font-semibold mb-6" style={{ color: "#8B6914" }}>
                  {activeMenu.toUpperCase()}
                </p>

                {megaMenus[activeMenu].items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setActiveMenu(null)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#ecdcc8";
                      setHoveredItem(item);
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      setHoveredItem(null);
                    }}
                    className="block text-sm text-gray-600 hover:text-amber-800 transition mb-2 tracking-wide"
                    style={{
                      padding: "8px 12px",
                      borderRadius: "4px",
                      backgroundColor: "transparent",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url(${megaMenus[activeMenu].banner.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: hoveredItem?.image ? `url(${hoveredItem.image})` : "none",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: hoveredItem ? 1 : 0,
                    transition: "opacity 0.5s ease-in-out",
                  }}
                />

                <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.38)" }} />

                <div style={{ position: "absolute", bottom: "32px", left: "48px", right: "48px", zIndex: 1 }}>
                  <p style={{ color: "#f5e6c8", fontSize: "11px", letterSpacing: "0.2em", marginBottom: "8px" }}>
                    CASA DE FLOWERS
                  </p>

                  <h2
                    style={{
                      color: "white",
                      fontSize: "1.6rem",
                      fontWeight: "300",
                      letterSpacing: "0.15em",
                      fontFamily: "'Nunito', sans-serif",
                      marginBottom: "8px",
                      textTransform: "uppercase",
                    }}
                  >
                    {hoveredItem?.title || megaMenus[activeMenu].banner.title}
                  </h2>

                  <p
                    style={{
                      color: "rgba(255,255,255,0.85)",
                      fontSize: "13px",
                      maxWidth: "480px",
                      lineHeight: "1.6",
                      marginBottom: "16px",
                    }}
                  >
                    {hoveredItem?.subtitle || megaMenus[activeMenu].banner.subtitle}
                  </p>

                  <Link
                    to={hoveredItem?.path || "/shop"}
                    onClick={() => setActiveMenu(null)}
                    style={{
                      display: "inline-block",
                      backgroundColor: "#8B6914",
                      color: "white",
                      fontSize: "11px",
                      letterSpacing: "0.2em",
                      padding: "10px 24px",
                      textDecoration: "none",
                      transition: "background-color 0.2s ease",
                    }}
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
                      onClick={() => {
                        setMenuOpen(false);
                        setMobileExpanded(null);
                      }}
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
