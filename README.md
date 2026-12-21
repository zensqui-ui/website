# Unwritten Itinerary — Website (GitHub + Firebase Hosting Ready)

Complete responsive website for **Unwritten Itinerary** with Firebase Hosting, Google Sign-In, Cloud Firestore login logging, and instant email alerts whenever someone logs in.

## Folder Structure
```text
unwritten-itinerary-web/
├── public/
│   ├── index.html          # Complete website (123 unique HD city photos, 8 real nature sounds, Fate Dart, Light & Grey-Orange Dark Mode)
│   └── firebase-config.js  # <-- EDIT ONLY THIS FILE with your Firebase config & email alert key
├── firebase.json           # Firebase Hosting & Firestore rules config
├── .firebaserc             # Replace YOUR_FIREBASE_PROJECT_ID with your Firebase Project ID
├── firestore.rules         # Secure Firestore rules for login_logs & user profiles
├── .gitignore              # Clean GitHub ignore rules
└── .github/workflows/
    └── firebase-hosting.yml # Optional auto-deploy to Firebase on every push to main
```

---

## Step 1: Set Up Firebase (2 Minutes)
1. Go to **[Firebase Console](https://console.firebase.google.com/)** and create/open your project.
2. **Enable Login**: Go to **Authentication → Sign-in method** and turn on **Google** (and optionally **Email/Password**).
3. **Enable Database**: Go to **Firestore Database → Create database** (Production mode).
4. **Get Your Web Config**: Go to **Project Settings (gear icon) → Your apps → Web (`</>`)** and copy your `firebaseConfig`.
5. Open **`public/firebase-config.js`** and paste your `firebaseConfig` values.
6. Open **`.firebaserc`** and replace `YOUR_FIREBASE_PROJECT_ID` with your actual Firebase Project ID.

---

## Step 2: Receive Every User's Login Details in Your Email (30 Seconds)
Every login is **automatically saved** in **Firebase Console → Firestore Database → `login_logs`** (Name, Email, Phone, Login Method, Region, Timestamp IST, and Device).

To ALSO receive an **instant email in your inbox** every time someone logs in:
1. Go to **[web3forms.com](https://web3forms.com/)** (100% free, no backend needed).
2. Enter your email address and click **Create your Access Key**.
3. Paste that key into `web3FormsAccessKey: "YOUR_KEY_HERE"` inside **`public/firebase-config.js`**.
*(Alternatively, you can paste a Formspree endpoint in `formspreeEndpoint` or enable Firebase's official "Trigger Email from Firestore" extension.)*

---

## Step 3: Push to GitHub
Unzip this folder, open a terminal inside `unwritten-itinerary-web/`, and run:
```bash
git init
git add .
git commit -m "Initial commit: Unwritten Itinerary website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/unwritten-itinerary-web.git
git push -u origin main
```

---

## Step 4: Deploy to Firebase Hosting
### Option A — Quick CLI Deploy
```bash
npm install -g firebase-tools
firebase login
firebase deploy
```
### Option B — Automatic Deploy from GitHub
Run `firebase init hosting:github` once (or add `FIREBASE_SERVICE_ACCOUNT` and `FIREBASE_PROJECT_ID` in your GitHub repo's **Settings → Secrets → Actions**). Every `git push` to `main` will automatically deploy live to Firebase Hosting!
