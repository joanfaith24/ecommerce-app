
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
const { cartItems, removeFromCart, updateQuantity, totalPrice, currency, convertPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center" style={{ paddingTop: "120px" }}>
        <h1 className="text-3xl tracking-widest font-light mb-6" style={{ color: "#8B6914" }}>
          YOUR CART
        </h1>
        <p className="text-gray-400 mb-8">Your cart is empty</p>
        <Link
          to="/shop"
          className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition"
        >
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 py-12" style={{ paddingTop: "120px" }}>
      {/* Header */}
      <h1 className="text-3xl tracking-widest font-light mb-12" style={{ color: "#8B6914" }}>
        YOUR CART
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-4 text-xs tracking-widest text-gray-400 border-b border-gray-100 pb-4 mb-6">
            <span className="col-span-2">PRODUCT</span>
            <span className="text-center">QUANTITY</span>
            <span className="text-right">TOTAL</span>
          </div>

          {/* Cart Items */}
          {cartItems.map((item) => (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 border-b border-gray-100 py-6 items-center">
              {/* Product */}
              <div className="col-span-2 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover"
                />
                <div>
                  <h3 className="text-sm text-gray-800">{item.name}</h3>
              <p className="text-xs text-gray-400 mt-1">
  {currency.code} {convertPrice(item.price)}
</p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-400 hover:text-red-600 mt-2 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-center">
                <div className="flex items-center border border-gray-200">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-2 text-gray-500 hover:text-amber-800 transition text-sm"
                  >
                    −
                  </button>
                  <span className="px-3 py-2 text-sm border-x border-gray-200">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-2 text-gray-500 hover:text-amber-800 transition text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="text-right">
                <p className="text-sm text-gray-800">
                  {currency.code} {convertPrice(item.price * item.quantity)}
                </p>
              </div>
            </div>
          ))}

          {/* Continue Shopping */}
          <div className="mt-6">
            <Link
              to="/shop"
              className="text-xs tracking-widest text-gray-500 hover:text-amber-800 flex items-center gap-2 transition"
            >
              ← CONTINUE SHOPPING
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8">
            <h2 className="text-sm tracking-widest font-bold mb-6" style={{ color: "#8B6914" }}>
              ORDER SUMMARY
            </h2>

            <div className="space-y-3 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-gray-500">
                  <span>{item.name} x{item.quantity}</span>
                 <span>{currency.code} {convertPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Subtotal</span>
                <span>{currency.code} {convertPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Delivery</span>
                <span>{currency.code} {convertPrice(150)}</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-gray-800 mt-4 pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>{currency.code} {convertPrice(totalPrice + 150)}</span>
              </div>
            </div>

            {/* Coupon */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Coupon code"
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mb-2"
              />
              <button className="text-xs tracking-widest text-amber-800 hover:underline">
                APPLY COUPON
              </button>
            </div>

            <Link
              to="/checkout"
              className="block w-full text-center py-4 bg-amber-800 text-white text-xs tracking-widest hover:bg-amber-900 transition"
            >
              PROCEED TO CHECKOUT
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cart;
