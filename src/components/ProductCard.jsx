
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function ProductCard({ product }) {
const { addToCart, toggleWishlist, isInWishlist, currency, convertPrice } = useCart();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product)}
        className="absolute top-3 right-3 z-10"
      >
        <svg
          className={`w-5 h-5 transition ${
            isInWishlist(product.id)
              ? "fill-amber-800 text-amber-800"
              : "fill-none text-gray-400 hover:text-amber-800"
          }`}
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
      </button>

      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden bg-gray-100 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
          {/* View Product Overlay */}
          {hovered && (
            <div className="absolute bottom-0 left-0 right-0 bg-amber-800 bg-opacity-90 py-3 text-center">
              <p className="text-white text-xs tracking-widest">+ VIEW PRODUCT</p>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm text-gray-800 hover:text-amber-800 transition">
            {product.name}
          </h3>
        </Link>
       <p className="text-sm text-gray-500 mt-1">
  {currency.code} {convertPrice(product.price)}
</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-2 w-full py-2 border border-amber-800 text-amber-800 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
