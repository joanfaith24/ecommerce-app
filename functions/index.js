
// functions/index.js  (deployed separately via Firebase CLI)
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

initializeApp();

// Triggered when a new order is created
exports.onOrderCreated = onDocumentCreated("orders/{orderId}", async (event) => {
  const order = event.data.data();
  const db = getFirestore();

  // Decrement stock for each ordered item
  for (const item of order.items) {
    const productRef = db.doc(`products/${item.productId}`);
    const product = await productRef.get();
    if (product.exists) {
      await productRef.update({ stock: product.data().stock - item.quantity });
    }
  }

  // Update order status
  await event.data.ref.update({ status: "confirmed" });
});
