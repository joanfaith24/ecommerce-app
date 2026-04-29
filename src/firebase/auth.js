
// src/firebase/auth.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, db } from "./config";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

// Register
export const registerUser = async (email, password, displayName) => {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email,
    displayName,
    role: "customer",       // or "seller"
    createdAt: serverTimestamp(),
  });
  return user;
};

// Login
export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

// Google Sign-In
export const signInWithGoogle = () =>
  signInWithPopup(auth, new GoogleAuthProvider());

// Logout
export const logoutUser = () => signOut(auth);

// Auth listener (use in a context/hook)
export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);
