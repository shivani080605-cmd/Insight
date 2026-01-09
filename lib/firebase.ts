// lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBg42MGwbW_Di2qN1CSMILSEmX9v-a7vRw",
  authDomain: "insighta-43adf.firebaseapp.com",
  projectId: "insighta-43adf",
  storageBucket: "insighta-43adf.appspot.com",
  messagingSenderId: "76561739908",
  appId: "1:76561739908:web:f2e011fe1f88f2683a52d1",
  measurementId: "G-8BJSCWXZSE",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;