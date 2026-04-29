
// src/firebase/firestore.js
import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, where,
  orderBy, limit, serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";

// ── Products ──────────────────────────────────────────
export const addProduct = (data) =>
  addDoc(collection(db, "products"), { ...data, createdAt: serverTimestamp() });

export const getProduct = async (id) => {
  const snap = await getDoc(doc(db, "products", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const getProducts = async ({ category, maxPrice, limitN = 20 } = {}) => {
  let q = collection(db, "products");
  const filters = [];
  if (category) filters.push(where("category", "==", category));
  if (maxPrice)  filters.push(where("price", "<=", maxPrice));
  q = query(q, ...filters, orderBy("createdAt", "desc"), limit(limitN));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateProduct = (id, data) =>
  updateDoc(doc(db, "products", id), data);

export const deleteProduct = (id) =>
  deleteDoc(doc(db, "products", id));

// ── Orders ────────────────────────────────────────────
export const createOrder = (userId, items, total) =>
  addDoc(collection(db, "orders"), {
    userId,
    items,
    total,
    status: "pending",
    createdAt: serverTimestamp(),
  });

export const getUserOrders = async (userId) => {
  const q = query(
    collection(db, "orders"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ── Cart (Firestore) ──────────────────────────────────
export const getCart = async (userId) => {
  const snap = await getDoc(doc(db, "carts", userId));
  return snap.exists() ? snap.data() : { items: [] };
};

export const updateCart = (userId, items) =>
  updateDoc(doc(db, "carts", userId), { items });
