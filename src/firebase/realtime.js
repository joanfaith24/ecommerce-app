import {
  ref,
  set,
  onValue,
  onDisconnect
} from "firebase/database";
import { rtdb } from "./config";

// Live cart
export const setLiveCart = async (userId, items) => {
  await set(ref(rtdb, `carts/${userId}`), {
    items,
    updatedAt: { ".sv": "timestamp" }
  });
};

export const subscribeToCart = (userId, callback) => {
  const cartRef = ref(rtdb, `carts/${userId}`);
  return onValue(cartRef, (snap) => callback(snap.val()));
};

// Product stock
export const subscribeToStock = (productId, callback) => {
  const stockRef = ref(rtdb, `stock/${productId}`);
  return onValue(stockRef, (snap) => callback(snap.val()));
};

// Presence
export const setUserOnline = (userId) => {
  const userRef = ref(rtdb, `presence/${userId}`);

  set(userRef, {
    online: true,
    lastSeen: { ".sv": "timestamp" }
  });

  onDisconnect(userRef).set({
    online: false,
    lastSeen: { ".sv": "timestamp" }
  });
};