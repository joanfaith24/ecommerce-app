
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

function ProductDetail() {
  const { id } = useParams();
const { addToCart, toggleWishlist, isInWishlist, currency, convertPrice } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));
  const relatedProducts = products.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  ).slice(0, 4);

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400">Product not found</p>
        <Link to="/shop" className="text-amber-800 text-sm mt-4 block">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 py-12" style={{ paddingTop: "160px" }}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-8 tracking-widest">
        <Link to="/" className="hover:text-amber-800">HOME</Link>
        <span>›</span>
        <Link to="/shop" className="hover:text-amber-800">SHOP</Link>
        <span>›</span>
        <span className="text-amber-800">{product.name.toUpperCase()}</span>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        {/* Image */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
          <button
            onClick={() => toggleWishlist(product)}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow"
          >
            <svg
              className={`w-5 h-5 ${
                isInWishlist(product.id)
                  ? "fill-amber-800 text-amber-800"
                  : "fill-none text-gray-400"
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
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-widest text-gray-400 mb-2">
            {product.category.toUpperCase()}
          </p>
          <h1 className="text-2xl md:text-3xl font-light text-gray-800 mb-4">
            {product.name}
          </h1>
          <p className="text-xl text-gray-600 mb-6">
  {currency.code} {convertPrice(product.price)}
</p>
          <p className="text-sm text-gray-500 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <p className="text-xs tracking-widest text-gray-500">QUANTITY</p>
            <div className="flex items-center border border-gray-200">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-500 hover:text-amber-800 transition"
              >
                −
              </button>
              <span className="px-4 py-2 text-sm border-x border-gray-200">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-500 hover:text-amber-800 transition"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 text-xs tracking-widest transition mb-4 ${
              added
                ? "bg-green-600 text-white"
                : "bg-amber-800 text-white hover:bg-amber-900"
            }`}
          >
            {added ? "✓ ADDED TO CART" : "ADD TO CART"}
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => toggleWishlist(product)}
            className="w-full py-4 text-xs tracking-widest border border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white transition"
          >
            {isInWishlist(product.id) ? "♥ IN WISHLIST" : "♡ ADD TO WISHLIST"}
          </button>

          {/* Delivery Info */}
          <div className="mt-8 border-t border-gray-100 pt-6 space-y-3">
            <p className="text-xs text-gray-400 flex items-center gap-2">
              🚚 <span>Same day delivery available for orders before 12PM</span>
            </p>
            <p className="text-xs text-gray-400 flex items-center gap-2">
              🌸 <span>Fresh flowers guaranteed</span>
            </p>
            <p className="text-xs text-gray-400 flex items-center gap-2">
              📦 <span>Signature Maison Des Fleurs packaging</span>
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-xl tracking-widest font-light mb-8" style={{ color: "#8B6914" }}>
            YOU MAY ALSO LIKE
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetail;
