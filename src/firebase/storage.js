
// src/firebase/storage.js
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./config";

export const uploadProductImage = (file, productId, onProgress) => {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, `products/${productId}/${file.name}`);
    const task = uploadBytesResumable(storageRef, file);

    task.on(
      "state_changed",
      (snap) => onProgress?.(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
      reject,
      async () => resolve(await getDownloadURL(task.snapshot.ref))
    );
  });
};

export const deleteProductImage = (path) =>
  deleteObject(ref(storage, path));
