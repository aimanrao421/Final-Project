// src/firebase/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // 1. Storage import karein
import { firebaseConfig } from "../firebaseConfig"; 

const app = initializeApp(firebaseConfig);

// Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); // 2. Storage initialize aur export karein

// Google Provider export taake Login screen par use ho sake
export const googleProvider = new GoogleAuthProvider(); 

// Google login ke waqt account select karne ka option dene ke liye
googleProvider.setCustomParameters({ prompt: 'select_account' });