// src/lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAnUCBo9C3d_C6ZbWbZBKCmxqrabSXu--Q",
  authDomain: "techparts-9eed3.firebaseapp.com",
  projectId: "techparts-9eed3",
  storageBucket: "techparts-9eed3.firebasestorage.app",
  messagingSenderId: "159906135132",
  appId: "1:159906135132:web:907b8e8b9328ec9e54fa99",
  measurementId: "G-EC8TRXJ2DL",
};

// 🔥 Inicializar app
const app = initializeApp(firebaseConfig);

// 📦 Firestore
export const db = getFirestore(app);

// 👤 Auth (para login / roles)
export const auth = getAuth(app);
