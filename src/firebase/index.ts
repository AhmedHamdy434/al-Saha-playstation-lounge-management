import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDuvin6Smktd74xp9_bAi9Ih5KbGttsNus",
  authDomain: "playstation-b79c9.firebaseapp.com",
  projectId: "playstation-b79c9",
  storageBucket: "playstation-b79c9.firebasestorage.app",
  messagingSenderId: "289846867330",
  appId: "1:289846867330:web:c5a52b991d90efd230cb9b",
  measurementId: "G-03K1RSFZ5W"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);