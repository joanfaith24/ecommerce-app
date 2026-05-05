import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo
} from "react";

const CartContext = createContext();

// Currency config (demo rates)
const currencies = {
  PH: { code: "PHP", symbol: "₱", rate: 1 },
  US: { code: "USD", symbol: "$", rate: 0.017 },
  AE: { code: "AED", symbol: "AED", rate: 0.063 },
  SA: { code: "SAR", symbol: "SAR", rate: 0.064 },
  KW: { code: "KWD", symbol: "KWD", rate: 0.0052 },
  UK: { code: "GBP", symbol: "£", rate: 0.014 },
  SG: { code: "SGD", symbol: "S$", rate: 0.023 },
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("PH");

  const currency = currencies[selectedCountry];

  // 🔄 Load from localStorage (on mount)
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedWishlist = localStorage.getItem("wishlist");

    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // 💾 Save to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // 💱 Convert price (returns NUMBER)
  const convertPrice = (price) => price * currency.rate;

  // 🛒 Add to cart
  const addToCart = (product) => {
    if (!product?.id) return;

    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // ❌ Remove item
  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  // 🔢 Update quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // 🧹 Clear cart
  const clearCart = () => setCartItems([]);

  // ❤️ Toggle wishlist
  const toggleWishlist = (product) => {
    if (!product?.id) return;

    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }

      return [...prev, product];
    });
  };

  // 🔍 Check wishlist
  const isInWishlist = (productId) =>
    wishlist.some((item) => item.id === productId);

  // 📊 Memoized totals
  const totalItems = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    [cartItems]
  );

  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        totalItems,
        totalPrice,
        selectedCountry,
        setSelectedCountry,
        currency,
        convertPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ✅ Safe hook
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used within CartProvider"
    );
  }

  return context;
}