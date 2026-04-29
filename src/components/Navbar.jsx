import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Navbar({ isHome }) {
const { totalItems, wishlist, setSelectedCountry, currency } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState({ code: "PH", flag: "🇵🇭", name: "Philippines" });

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
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: isTransparent ? "transparent" : "white",
        borderBottom: isTransparent ? "none" : "1px solid #f3f4f6",
        transition: "all 0.4s ease",
        boxShadow: isTransparent ? "none" : "0 1px 8px rgba(0,0,0,0.06)"
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-5">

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

        {/* Center - Logo */}
        <Link to="/" className="text-center">
          <h1
            className="text-2xl md:text-3xl tracking-widest font-light transition-all duration-400"
            style={{
              color: isTransparent ? "white" : "#8B6914",
              fontFamily: "Georgia, serif"
            }}
          >
            CASA <span className="text-sm">de</span> FLOWERS
          </h1>
        </Link>

        {/* Right - Icons */}
        <div className="flex items-center gap-4 w-32 justify-end">
          {/* Search */}
          <button onClick={() => setSearchOpen(!searchOpen)}>
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Wishlist */}
          <Link to="/shop" className="relative">
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link to="/shop">
            <svg
              className="w-5 h-5 hover:text-amber-800 transition"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>

          {/* Mobile Menu */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <svg
              className="w-5 h-5"
              style={{ color: isTransparent ? "white" : "#4b5563" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="px-6 py-3 border-b border-gray-100 bg-white">
          <input
            type="text"
            placeholder="Search for flowers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-2 border border-gray-300 focus:outline-none focus:border-amber-800 text-sm"
            autoFocus
          />
        </div>
      )}

      {/* Navigation Links - Desktop */}
      <nav
        className="hidden md:flex items-center justify-center gap-12 px-6 py-3"
        style={{ borderTop: isTransparent ? "1px solid rgba(255,255,255,0.2)" : "1px solid #f3f4f6" }}
      >
        {[
          { label: "Categories", path: "/shop" },
          { label: "Occasions", path: "/shop" },
          { label: "Spring Collection", path: "/shop" },
          { label: "Special Editions", path: "/shop" },
          { label: "Gift Sets & Sweets", path: "/shop" },
          { label: "Events", path: "/shop" },
        ].map((item) => (
          <Link
            key={item.label}
            to={item.path}
            style={{ color: isTransparent ? "white" : "#374151" }}
            className="text-sm tracking-wide hover:text-amber-800 transition whitespace-nowrap"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex flex-col gap-4">
          {[
            { label: "Categories", path: "/shop" },
            { label: "Occasions", path: "/shop" },
            { label: "Spring Collection", path: "/shop" },
            { label: "Special Editions", path: "/shop" },
            { label: "Gift Sets & Sweets", path: "/shop" },
            { label: "Events", path: "/shop" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-wide text-gray-700 hover:text-amber-800 transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;