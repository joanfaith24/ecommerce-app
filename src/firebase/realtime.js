
// src/firebase/realtime.js
import { ref, set, get, onValue, push, remove, serverTimestamp } from "firebase/database";
import { rtdb } from "./config";

// Live cart
export const setLiveCart = (userId, items) =>
  set(ref(rtdb, `carts/${userId}`), { items, updatedAt: serverTimestamp() });

export const subscribeToCart = (userId, callback) =>
  onValue(ref(rtdb, `carts/${userId}`), (snap) => callback(snap.val()));

// Product stock (live)
export const subscribeToStock = (productId, callback) =>
  onValue(ref(rtdb, `stock/${productId}`), (snap) => callback(snap.val()));

// User online presence
export const setUserOnline = (userId) =>
  set(ref(rtdb, `presence/${userId}`), { online: true, lastSeen: serverTimestamp() });

export const setUserOffline = (userId) =>
  set(ref(rtdb, `presence/${userId}`), { online: false, lastSeen: serverTimestamp() });
