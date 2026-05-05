import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Checkout() {
  const { cartItems, totalPrice, clearCart, currency, convertPrice } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
    paymentMethod: "gcash",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.firstName || !form.lastName || !form.email || !form.phone || !form.address) {
      alert("Please fill in all required fields!");
      return;
    }

    setLoading(true);

    // ── Credit / Debit Card → redirect to Stripe ──────────────
    if (form.paymentMethod === "card") {
      try {
        const res = await fetch(
          "https://YOUR_REGION-YOUR_PROJECT_ID.cloudfunctions.net/createCheckoutSession", // 👈 replace with your actual Cloud Function URL
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              items: cartItems,
              customerEmail: form.email,
              customerName: `${form.firstName} ${form.lastName}`,
            }),
          }
        );

        const data = await res.json();

        if (data.url) {
          window.location.href = data.url; // 👈 redirects to Stripe checkout
        } else {
          alert("Something went wrong with payment. Please try again.");
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        alert("Payment failed. Please try again.");
        setLoading(false);
      }
      return;
    }

    // ── Other payment methods → simulate order placed ──────────
    setTimeout(() => {
      setLoading(false);
      setOrderPlaced(true);
      clearCart();
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-20 text-center" style={{ paddingTop: "160px" }}>
        <div className="text-6xl mb-6">🌸</div>
        <h1 className="text-3xl tracking-widest font-light mb-4" style={{ color: "#8B6914" }}>
          ORDER PLACED!
        </h1>
        <p className="text-gray-500 mb-8">
          Thank you for your order! We will contact you shortly to confirm your delivery.
        </p>
        <Link
          to="/"
          className="border border-amber-800 text-amber-800 px-8 py-3 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition"
        >
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-20 text-center" style={{ paddingTop: "120px" }}>
        <p className="text-gray-400 mb-6">Your cart is empty!</p>
        <Link to="/shop" className="text-amber-800 text-sm">Go to Shop</Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 py-12" style={{ paddingTop: "120px" }}>
      <h1 className="text-3xl tracking-widest font-light mb-12" style={{ color: "#8B6914" }}>
        CHECKOUT
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left - Form */}
        <div>
          {/* Contact Info */}
          <h2 className="text-xs tracking-widest font-bold mb-6" style={{ color: "#8B6914" }}>
            CONTACT INFORMATION
          </h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-gray-400 tracking-widest">FIRST NAME *</label>
              <input type="text" name="firstName" value={form.firstName} onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1" />
            </div>
            <div>
              <label className="text-xs text-gray-400 tracking-widest">LAST NAME *</label>
              <input type="text" name="lastName" value={form.lastName} onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1" />
            </div>
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-400 tracking-widest">EMAIL *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1" />
          </div>

          <div className="mb-8">
            <label className="text-xs text-gray-400 tracking-widest">PHONE *</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1" />
          </div>

          {/* Delivery Info */}
          <h2 className="text-xs tracking-widest font-bold mb-6" style={{ color: "#8B6914" }}>
            DELIVERY INFORMATION
          </h2>

          <div className="mb-4">
            <label className="text-xs text-gray-400 tracking-widest">DELIVERY ADDRESS *</label>
            <input type="text" name="address" value={form.address} onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1" />
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-400 tracking-widest">CITY *</label>
            <input type="text" name="city" value={form.city} onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1" />
          </div>

          <div className="mb-8">
            <label className="text-xs text-gray-400 tracking-widest">ORDER NOTES (OPTIONAL)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 mt-1 resize-none"
              placeholder="Special instructions for your order..." />
          </div>

          {/* Payment Method */}
          <h2 className="text-xs tracking-widest font-bold mb-6" style={{ color: "#8B6914" }}>
            PAYMENT METHOD
          </h2>

          <div className="space-y-3 mb-8">
            {[
              { value: "gcash", label: "📱 GCash" },
              { value: "maya", label: "📱 Maya" },
              { value: "card", label: "💳 Credit / Debit Card" },
              { value: "cod", label: "💵 Cash on Delivery" },
            ].map((method) => (
              <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.value}
                  checked={form.paymentMethod === method.value}
                  onChange={handleChange}
                  className="accent-amber-800"
                />
                <span className="text-sm text-gray-600">{method.label}</span>
              </label>
            ))}
          </div>

          {/* Show test card info when card is selected */}
          {form.paymentMethod === "card" && (
            <div className="bg-amber-50 border border-amber-200 p-4 mb-6 rounded">
              <p className="text-xs font-bold tracking-widest text-amber-800 mb-2">🧪 TEST MODE</p>
              <p className="text-xs text-gray-500 mb-1">Use this test card number:</p>
              <p className="text-sm font-mono text-gray-700 mb-1">4242 4242 4242 4242</p>
              <p className="text-xs text-gray-500">Expiry: any future date &nbsp;|&nbsp; CVC: any 3 digits</p>
            </div>
          )}
        </div>

        {/* Right - Order Summary */}
        <div>
          <div className="bg-gray-50 p-8 sticky top-24">
            <h2 className="text-xs tracking-widest font-bold mb-6" style={{ color: "#8B6914" }}>
              YOUR ORDER
            </h2>

            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover" />
                <div className="flex-1">
                  <p className="text-sm text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm text-gray-600">
                  {currency.code} {convertPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}

            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>{currency.code} {convertPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Delivery</span>
                <span>{currency.code} {convertPrice(150)}</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-gray-800 pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>{currency.code} {convertPrice(totalPrice + 150)}</span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-4 mt-6 text-xs tracking-widest transition ${
                loading
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-amber-800 text-white hover:bg-amber-900"
              }`}
            >
              {loading
                ? "PROCESSING..."
                : form.paymentMethod === "card"
                ? "PAY WITH CARD →"
                : "PLACE ORDER"}
            </button>

            <p className="text-xs text-gray-400 text-center mt-4">
              🔒 Your payment information is secure
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
