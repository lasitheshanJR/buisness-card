/* ==========================================================================
   FIREBASE CONFIGURATION & CREW ADMIN SETUP
   1. Create a free Firebase project at https://console.firebase.google.com
   2. Enable Authentication -> Sign-in method -> Google
   3. Enable Cloud Firestore -> Create database
   4. Paste your Web App config object below & add your Admin Gmail(s).
   (Until you paste your real keys, the app runs in Demo Mode locally!)
   ========================================================================== */

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD6OWcsaK_zOXu1mGRUCgkhKifq6JeY0Tk",
  authDomain: "wishes-ec8d1.firebaseapp.com",
  projectId: "wishes-ec8d1",
  storageBucket: "wishes-ec8d1.firebasestorage.app",
  messagingSenderId: "530984434390",
  appId: "1:530984434390:web:6c37a89dc216a0506ae777",
  measurementId: "G-E23B35P4QY"
};

/* Crew Admin email(s) — only these Google accounts can assign the birthday person */
export const ADMIN_EMAILS = [
  "admin@familycrew.com"
];

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY" &&
    FIREBASE_CONFIG.projectId &&
    FIREBASE_CONFIG.projectId !== "YOUR_PROJECT_ID"
  );
}

const app = initializeApp(FIREBASE_CONFIG);
const analytics = getAnalytics(app);