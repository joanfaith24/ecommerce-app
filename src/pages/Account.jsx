
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.js";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Account() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  if (!user) return null;

  return (
    <main style={{ paddingTop: "120px" }}>
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl tracking-widest font-light mb-12" style={{ color: "#8B6914" }}>
          MY ACCOUNT
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-gray-50 p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-amber-800 flex items-center justify-center text-white text-2xl font-light mx-auto mb-3">
                  {user.displayName?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                </div>
                <p className="text-sm font-medium text-gray-800">{user.displayName || "Customer"}</p>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>

              <div className="space-y-2">
                {[
                  { label: "My Orders", icon: "📦" },
                  { label: "My Wishlist", icon: "♡", path: "/wishlist" },
                  { label: "My Addresses", icon: "📍" },
                  { label: "Account Settings", icon: "⚙️" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.path || "#"}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:text-amber-800 hover:bg-white transition rounded"
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:text-red-600 transition w-full text-left"
                >
                  <span>🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2">
            <div className="bg-gray-50 p-6 mb-6">
              <h2 className="text-xs tracking-widest font-bold mb-4" style={{ color: "#8B6914" }}>
                ACCOUNT DETAILS
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-400 tracking-widest">NAME</p>
                  <p className="text-sm text-gray-700">{user.displayName || "Not set"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 tracking-widest">EMAIL</p>
                  <p className="text-sm text-gray-700">{user.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6">
              <h2 className="text-xs tracking-widest font-bold mb-4" style={{ color: "#8B6914" }}>
                RECENT ORDERS
              </h2>
              <div className="text-center py-8">
                <p className="text-gray-400 text-sm mb-4">No orders yet</p>
                <Link
                  to="/shop"
                  className="border border-amber-800 text-amber-800 px-6 py-2 text-xs tracking-widest hover:bg-amber-800 hover:text-white transition inline-block"
                >
                  START SHOPPING
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Account;