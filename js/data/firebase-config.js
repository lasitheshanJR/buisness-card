/* ==========================================================================
   FIREBASE CONFIGURATION & CREW ADMIN SETUP
   1. Create a free Firebase project at https://console.firebase.google.com
   2. Enable Authentication -> Sign-in method -> Google
   3. Enable Cloud Firestore -> Create database
   4. Paste your Web App config object below & add your Admin Gmail(s).
   (Until you paste your real keys, the app runs in Demo Mode locally!)
   ========================================================================== */

export const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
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
