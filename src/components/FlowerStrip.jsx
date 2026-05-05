
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products.js";

// Pick 20 random products for the strip
const stripProducts = [...products]
  .sort(() => Math.random() - 0.5)
  .slice(0, 20);

// Duplicate for seamless loop
const loopProducts = [...stripProducts, ...stripProducts];

function FlowerStrip() {
  const navigate = useNavigate();
  const trackRef = useRef(null);

  const handleMouseEnter = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  };

  const handleMouseLeave = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  };

  return (
    <section style={{ overflow: "hidden", padding: "40px 0", backgroundColor: "#fdf8f2" }}>

      <style>{`
        @keyframes slideLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .strip-track {
          display: flex;
          gap: 16px;
          width: max-content;
          animation: slideLeft 40s linear infinite;
        }
        .strip-card {
          position: relative;
          width: 200px;
          height: 200px;
          flex-shrink: 0;
          overflow: hidden;
          cursor: pointer;
          border-radius: 4px;
        }
        .strip-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
          display: block;
        }
        .strip-card:hover img {
          transform: scale(1.08);
        }
        .strip-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
        }
        .strip-card:hover .strip-overlay {
          background: rgba(0,0,0,0.45);
        }
        .strip-label {
          opacity: 0;
          color: white;
          font-size: 11px;
          letter-spacing: 0.2em;
          font-weight: 500;
          padding: 8px 16px;
          border: 1px solid white;
          transition: opacity 0.3s ease;
          white-space: nowrap;
        }
        .strip-card:hover .strip-label {
          opacity: 1;
        }
      `}</style>

      <div
        className="strip-track"
        ref={trackRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {loopProducts.map((product, index) => (
          <div
            key={`${product.id}-${index}`}
            className="strip-card"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img src={product.image} alt={product.name} />
            <div className="strip-overlay">
              <span className="strip-label">VIEW PRODUCT</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default FlowerStrip;
