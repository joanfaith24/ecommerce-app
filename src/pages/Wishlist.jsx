
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

function Wishlist() {
  const { wishlist } = useCart();

  return (
    <main style={{ paddingTop: "120px" }}>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl tracking-widest font-light mb-12" style={{ color: "#8B6914" }}>
          MY WISHLIST
        </h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">♡</p>
            <p className="text-gray-400 mb-8">Your wishlist is empty</p>
            <Link
              to="/shop"
              className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition"
            >
              EXPLORE PRODUCTS
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Wishlist;