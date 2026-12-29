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
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
  measurementId: import.meta.env.VITE_measurementId
};

/* Crew Admin email(s) — only these Google accounts can assign the birthday person */
export const ADMIN_EMAILS = [
  "admin@familycrew.com",
  "techlasi333@gmail.com"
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