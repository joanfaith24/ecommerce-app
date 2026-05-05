
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images/slide1.jpg",
    title: "FRESH FLOWERS",
    subtitle: "FROM FULL BLOOM STRAIGHT TO YOUR ROOM",
    description: "Shop from bright and aromatic fresh flowers assortments fit for anyone, anywhere, any occasion!",
  },
  {
    image: "/images/slide2.jpg",
    title: "LUXURY BOUQUETS",
    subtitle: "ELEGANCE IN EVERY PETAL",
    description: "Discover our exclusive collection of luxury bouquets crafted for the most special moments.",
  },
  {
    image: "/images/slide3.jpg",
    title: "SPRING COLLECTION",
    subtitle: "BLOOM INTO THE SEASON",
    description: "Celebrate the beauty of spring with our stunning seasonal flower arrangements.",
  },
  {
    image: "/images/slide4.jpg",
    title: "WEDDING BELLE PRESTIGE",
    subtitle: "ETERNAL LOVE & SIMPLICITY",
    description: "Our classic wedding arrangement features elegant white roses and soft pink lilies. A timeless choice for ceremonies and formal events.",
  },
  {
    image: "/images/slide5.jpg",
    title: "MIDNIGHT LUXE BOUQUET",
    subtitle: "A SOPHISTICATED GIFT EXPERIENCE",
    description: "A luxurious, circular presentation of deep reds, purplelis, and classic white blooms against a dramatic dark background. Comes in our signature gift box.",
  },
  {
    image: "/images/slide6.jpg",
    title: "VIBRANT SPRING MIX",
    subtitle: "A JOYFUL CELEBRATION OF NATURE",
    description: "Our hand-tied meadow-style bouquet features a rich blend of ranunculus, roses, and delphinium. Perfect for bringing color to any room.",
  },
  {
    image: "/images/slide7.jpg",
    title: "CITY BLOOM COLLECTION",
    subtitle: "MODERN ELEGANCE, RUSTIC CHARM",
    description: "A compact arrangement of vibrant red and purple anemones, yellow roses, and a mix of tulips. A sophisticated gift with a wild feel.",
  },
  {
    image: "/images/slide8.jpg",
    title: "SPECIAL EDITIONS",
    subtitle: "CRAFTED WITH LOVE AND CARE",
    description: "Explore our limited edition arrangements designed by our master florists.",
  },
  {
    image: "/images/slide9.jpg",
    title: "GIFT SETS & SWEETS",
    subtitle: "THE PERFECT GIFT FOR EVERY OCCASION",
    description: "Pair our beautiful flowers with our handpicked selection of sweets and gifts.",
  },
  {
    image: "/images/slide10.jpg",
    title: "ZEN BLOOM ARRANGEMENT",
    subtitle: "SERENE & MINIMALIST DESIGN",
    description: "A thoughtful, low-profile arrangement of white and yellow roses in a simple ceramic pot. Designed to bring calm to a desk or coffee table.",
  },
];

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);




 useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setTimeout(() => {
          setFadeIn(true);
        }, 100);
      }, 800);
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  

  const slide = slides[currentSlide];

  return (
   <section style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {/* Background Image */}
      <img
        key={currentSlide}
        src={slide.image}
        alt={slide.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          opacity: fadeIn ? 1 : 0,
          transition: "opacity 0.8s ease-in-out",
        }}
      />

      {/* Overlay */}
      <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.15)" }} />

     {/* Text Box */}
<div
  style={{
    position: "absolute",
    bottom: "48px",
    left: "16px",
    right: "16px",
    backgroundColor: "rgba(255,255,255,0.92)",
    padding: "16px 20px",
    maxWidth: "400px",
    opacity: fadeIn ? 1 : 0,
    transition: "opacity 0.8s ease-in-out",
  }}
>
  <h2 style={{
    fontSize: "11px",
    letterSpacing: "0.2em",
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: "6px",
  }}>
    {slide.title}
  </h2>
  <p style={{
    color: "#92400e",
    fontSize: "13px",
    letterSpacing: "0.08em",
    marginBottom: "6px",
  }}>
    {slide.subtitle}
  </p>
  {/* Hide description on mobile */}
  <p className="hidden md:block" style={{
    fontSize: "13px",
    color: "#6b7280",
    marginBottom: "12px",
    lineHeight: "1.6",
  }}>
    {slide.description}
  </p>
  <Link to="/shop" style={{
    fontSize: "12px",
    color: "#1f2937",
    letterSpacing: "0.1em",
  }}>
    Shop Now ›
  </Link>
</div>
      {/* Slide Indicators */}
      <div style={{ position: "absolute", bottom: "24px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px", alignItems: "center" }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setFadeIn(false);
              setTimeout(() => {
                setCurrentSlide(i);
                setFadeIn(true);
              }, 800);
            }}
            style={{
              width: i === currentSlide ? "32px" : "24px",
              height: "2px",
              backgroundColor: i === currentSlide ? "#1f2937" : "#9ca3af",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
          />
        ))}
        <span style={{ fontSize: "11px", color: "#6b7280", marginLeft: "8px" }}>
          {currentSlide + 1} | {slides.length}
        </span>
      </div>
    </section>
  );
}

export default HeroSlider;