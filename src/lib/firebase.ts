import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// 1. Tes identifiants de configuration Firebase (remplace avec les tiens)
const firebaseConfig = {
  apiKey: "AIzaSyCOf3Q1PVfCSSE_SlE6EiUDI27zupBIHpM",
  authDomain: "gaming-zone-d7394.firebaseapp.com",
  projectId: "gaming-zone-d7394",
  storageBucket: "gaming-zone-d7394.firebasestorage.app",
  messagingSenderId: "893273226041",
  appId: "1:893273226041:web:03f9f963db9d1efb8e46e8",
  measurementId: "G-GRZGQVSTQ0"
};

// 2. Initialiser l'application Firebase (évite la ré-initialisation côté Next.js)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// 3. Exporter les services que nous allons utiliser
export const db = getFirestore(app); // Firestore (base de données NoSQL)
export const auth = getAuth(app); // Auth (authentification)
export const storage = getStorage(app); // Storage (images, fichiers)

// Si tu utilises les Cloud Functions, tu n'as pas besoin de les exporter ici pour le moment.