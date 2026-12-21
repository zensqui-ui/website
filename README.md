# UI — Unwritten Itinerary (Website + Firebase Hosting)

Welcome! This folder contains your **complete, ready-to-deploy website**. Everything is neatly organized so you can upload it straight to **GitHub** and host it live on **Firebase Hosting** even with zero coding experience.

---

## Folder Map (What Every File Does)

| File / Folder | What It Does | Do You Need to Edit It? |
|---|---|---|
| `public/index.html` | Your entire website (Landing Page, 3D Flip Logo, Smart Radar, 124 Destinations, Fate Dart 3D India Map, Ambience Audio, Unwritten AI) | No (already complete!) |
| `public/firebase-config.js` | Your Firebase keys + Email Alert key | **YES — Paste your keys here (2 mins)** |
| `public/js/firebase-auth-bridge.js` | Connects Google/Email login, saves to Firestore `login_logs`, and emails you | No (automatic!) |
| `public/logo-light.png` & `public/logo-dark.png` | High-resolution 2K Light & Dark brand logos | No (for branding/socials) |
| `firebase.json` | Tells Firebase Hosting to serve the `public/` folder | No |
| `.firebaserc` | Links this folder to your Firebase Project ID | Put your Project ID here |
| `firestore.rules` | Protects your `login_logs` database | No |
| `.github/workflows/firebase-hosting.yml` | Auto-deploys to Firebase whenever you push to GitHub | No |

---

## Step 1: Upload to GitHub (Copy-Paste Easy)
1. Create a new repository on [GitHub](https://github.com/new) (e.g., `unwritten-itinerary-website`).
2. Unzip this download on your computer.
3. Upload **everything inside** the `unwritten-itinerary-web/` folder to your GitHub repo (using GitHub's **Add file → Upload files** button or GitHub Desktop).

## Step 2: Connect Firebase Login & Email Alerts (3 Minutes)
1. Open [Firebase Console](https://console.firebase.google.com) → Create a project.
2. In the left menu:
   - Go to **Authentication → Sign-in method** → Enable **Google** and **Email/Password**.
   - Go to **Firestore Database → Create database** (Start in production mode) → Paste `firestore.rules`.
3. Go to **Project Settings (gear icon) → Your Apps → Web (`</>`)** → Copy the 6 config values into `public/firebase-config.js`.
4. Put your Firebase Project ID inside `.firebaserc`.
5. For **instant login emails to your inbox**: visit [web3forms.com](https://web3forms.com), enter your email, and paste the free Access Key into `public/firebase-config.js`.

## Step 3: Go Live on Firebase Hosting
Run these two commands once in your terminal (after installing Node.js & `npm install -g firebase-tools`):
```bash
firebase login
firebase deploy
```
Your site goes live immediately on `https://<your-project-id>.web.app`! To connect your **GoDaddy domain**, go to **Firebase Console → Hosting → Add custom domain** and paste the 2 DNS records into GoDaddy.
