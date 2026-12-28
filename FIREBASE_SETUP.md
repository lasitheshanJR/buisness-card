# Firebase Setup Guide (Google Sign-In + Private Gift Vault)

Right now, the site runs in **Preview Mode** locally using `localStorage` so you can test all 3 roles (`Birthday Person`, `Crew Admin`, and `Family/Crew Member`) immediately.

To enable **real Google Sign-In** and **real Cloud Firestore** (so your whole family can open the link on their phones and only the assigned birthday person can unlock the gifts):

1. Go to [Firebase Console](https://console.firebase.google.com) and click **Add project**.
2. Go to **Authentication -> Sign-in method**, enable **Google**, and add your authorized domain (e.g., `yourusername.github.io` or `localhost`).
3. Go to **Firestore Database -> Create database** (Production mode).
4. In **Firestore Database -> Rules**, paste the contents of `firestore.rules` from this repo and click **Publish**.
5. In **Project Settings -> Your apps -> Web (`</>`)**, copy your `firebaseConfig` object and paste it into `js/data/firebase-config.js`.
6. In `js/data/firebase-config.js`, add your Gmail address to `ADMIN_EMAILS`:
   ```js
   export const ADMIN_EMAILS = ["your.gmail@gmail.com"];
   ```
7. Open the site, click **Sign in with Google** as the Admin, click **Assign** in the top bar, and set the Birthday Person's **Name** and **Google Email**!
