
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged
} from "firebase/auth";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

    useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/account");
      }
    });
    return () => unsubscribe();
  }, [navigate]);
  


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, form.email, form.password);
      } else {
        if (form.password !== form.confirmPassword) {
          setError("Passwords do not match!");
          setLoading(false);
          return;
        }
        const result = await createUserWithEmailAndPassword(auth, form.email, form.password);
        await updateProfile(result.user, { displayName: form.name });
      }
      navigate("/account");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <main style={{ paddingTop: "120px" }}>
      <section className="max-w-md mx-auto px-6 py-16">
        <h1 className="text-3xl tracking-widest font-light text-center mb-8" style={{ color: "#8B6914" }}>
          {isLogin ? "LOGIN" : "REGISTER"}
        </h1>

        <div className="bg-gray-50 p-8">
          {!isLogin && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 tracking-widest">FULL NAME</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="text-xs text-gray-400 tracking-widest">EMAIL</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
            />
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-400 tracking-widest">PASSWORD</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
            />
          </div>

          {!isLogin && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 tracking-widest">CONFIRM PASSWORD</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-amber-800 bg-transparent mt-1"
              />
            </div>
          )}

          {error && (
            <p className="text-red-400 text-xs mb-4">{error}</p>
          )}

          {isLogin && (
            <div className="text-right mb-6">
              <button className="text-xs text-gray-400 hover:text-amber-800 transition">
                Forgot password?
              </button>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full py-3 text-xs tracking-widest transition mb-4 ${
              loading
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-amber-800 text-white hover:bg-amber-900"
            }`}
          >
            {loading ? "PLEASE WAIT..." : isLogin ? "LOGIN" : "CREATE ACCOUNT"}
          </button>

          <p className="text-center text-xs text-gray-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
              className="text-amber-800 ml-1 hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-xs text-gray-400 hover:text-amber-800 transition">
            ← Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Login;