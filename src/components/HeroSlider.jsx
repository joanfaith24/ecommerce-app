
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images/events-party-pinkwhite-elegant-table-balloons.png",
    title: "FRESH FLOWERS",
    subtitle: "FROM FULL BLOOM STRAIGHT TO YOUR ROOM",
    description: "Shop from bright and aromatic fresh flowers assortments fit for anyone, anywhere, any occasion!",
  },
  {
    image: "/images/car-4.png",
    title: "LUXURY BOUQUETS",
    subtitle: "ELEGANCE IN EVERY PETAL",
    description: "Discover our exclusive collection of luxury bouquets crafted for the most special moments.",
  },
  {
    image: "/images/random-pink-bouquets.png",
    title: "SPRING COLLECTION",
    subtitle: "BLOOM INTO THE SEASON",
    description: "Celebrate the beauty of spring with our stunning seasonal flower arrangements.",
  },
  {
    image: "/images/random-blue-smallboxes-bouquets.png",
    title: "GIFT SETS & SWEETS",
    subtitle: "THE PERFECT GIFT FOR EVERY OCCASION",
    description: "Pair our beautiful flowers with our handpicked selection of sweets and gifts.",
  },
  {
    image: "/images/events-14.png",
    title: "SPECIAL EDITIONS",
    subtitle: "CRAFTED WITH LOVE AND CARE",
    description: "Explore our limited edition arrangements designed by our master florists.",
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
          bottom: "64px",
          left: "48px",
          backgroundColor: "rgba(255,255,255,0.92)",
          padding: "32px",
          maxWidth: "400px",
          opacity: fadeIn ? 1 : 0,
          transition: "opacity 0.8s ease-in-out",
        }}
      >
        <h2 style={{ fontSize: "12px", letterSpacing: "0.2em", fontWeight: "bold", color: "#1f2937", marginBottom: "12px" }}>
          {slide.title}
        </h2>
        <p style={{ color: "#92400e", fontSize: "16px", letterSpacing: "0.1em", marginBottom: "12px" }}>
          {slide.subtitle}
        </p>
        <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px", lineHeight: "1.6" }}>
          {slide.description}
        </p>
        <Link to="/shop" style={{ fontSize: "13px", color: "#1f2937", letterSpacing: "0.1em" }}>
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