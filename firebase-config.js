// ============================================================================
// UNWRITTEN ITINERARY — FIREBASE & LOGIN NOTIFICATION CONFIG
// Edit ONLY this file before deploying to Firebase Hosting / GitHub!
// ============================================================================

window.UNWRITTEN_FIREBASE_CONFIG = {
  // 1. Paste your Firebase Web App config from:
  //    Firebase Console -> Project Settings -> General -> Your apps -> SDK setup
  firebaseConfig: {
    apiKey: "PASTE_YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "PASTE_MESSAGING_SENDER_ID",
    appId: "PASTE_APP_ID"
  },

  // 2. Your email address (where login details should be sent)
  adminEmail: "your-email@example.com",

  // 3. EASIEST INSTANT EMAIL ALERTS (Free, Zero Backend, takes 30 seconds):
  //    Go to https://web3forms.com -> enter your email -> paste the Access Key below.
  //    Every time a user logs in (Google or Email), you instantly get their Name,
  //    Email, Phone, Login Method, Region & Timestamp in your inbox!
  web3FormsAccessKey: "",

  // 4. Optional alternative: Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx")
  formspreeEndpoint: "",

  // 5. Optional: Set to true if you installed Firebase's official
  //    "Trigger Email from Firestore" extension (writes to `mail` collection)
  enableFirestoreMailQueue: false
};
