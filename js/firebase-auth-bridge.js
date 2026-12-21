/**
 * =============================================================================
 *  UI — UNWRITTEN ITINERARY | BACKEND BRIDGE (Firebase Auth + Login Alerts)
 * =============================================================================
 *  WHAT THIS FILE DOES (Plain English):
 *  1. Reads your Firebase project keys from ./firebase-config.js
 *  2. Turns on one-click "Continue with Google" & Email Login inside the modal
 *  3. Saves every user login (name, email, time, provider) into Firestore
 *     collection: "login_logs"
 *  4. Sends YOU an instant email alert whenever someone logs in (via Web3Forms
 *     or Formspree — whichever key you pasted in public/firebase-config.js)
 *
 *  YOU DO NOT NEED TO EDIT THIS FILE!
 *  Only paste your keys inside: public/firebase-config.js
 * =============================================================================
 */

const cfg = window.UNWRITTEN_FIREBASE_CONFIG || {};
    const fbCfg = cfg.firebaseConfig || {};
    const hasFirebase = !!(fbCfg.apiKey && !String(fbCfg.apiKey).startsWith('PASTE_') && fbCfg.projectId && !String(fbCfg.projectId).startsWith('YOUR_'));

    let fbAuth = null;
    let fbDb = null;
    let fbMod = null;

    async function sendLoginDetailsToOwner(details) {
      const payload = {
        event: 'New Login — Unwritten Itinerary',
        name: details.name || 'Guest',
        email: details.email || 'Not provided',
        phone: details.phone || 'Not provided',
        provider: details.provider || 'Email Form',
        region: details.region || (window.state && window.state.origin) || 'IN',
        logged_in_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        page_url: window.location.href,
        device: navigator.userAgent
      };

      // 1. Save into Cloud Firestore (`login_logs` + `users/{uid}`) if Firebase is configured
      if (fbDb && fbMod) {
        try {
          await fbMod.addDoc(fbMod.collection(fbDb, 'login_logs'), {
            ...payload,
            uid: details.uid || null,
            createdAt: fbMod.serverTimestamp()
          });
          if (details.uid) {
            await fbMod.setDoc(fbMod.doc(fbDb, 'users', details.uid), {
              name: payload.name,
              email: payload.email,
              phone: payload.phone,
              photo: details.photo || '',
              provider: payload.provider,
              lastLoginAt: fbMod.serverTimestamp()
            }, { merge: true });
          }
          if (cfg.enableFirestoreMailQueue && cfg.adminEmail && !cfg.adminEmail.includes('example.com')) {
            await fbMod.addDoc(fbMod.collection(fbDb, 'mail'), {
              to: [cfg.adminEmail],
              message: {
                subject: `New Unwritten Itinerary Login: ${payload.name} (${payload.email})`,
                text: `User logged into Unwritten Itinerary:\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nMethod: ${payload.provider}\nTime: ${payload.logged_in_at}\nRegion: ${payload.region}`
              }
            });
          }
        } catch (err) {
          console.warn('[Firebase] Could not write login log:', err.message);
        }
      }

      // 2. Instant Email Notification via Web3Forms (Free, zero backend)
      if (cfg.web3FormsAccessKey) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: cfg.web3FormsAccessKey,
              subject: `New Login: ${payload.name} (${payload.email}) — Unwritten Itinerary`,
              from_name: 'Unwritten Itinerary Login Alert',
              ...payload
            })
          });
        } catch (err) {
          console.warn('[Web3Forms] Email alert failed:', err.message);
        }
      }

      // 3. Optional Formspree Webhook
      if (cfg.formspreeEndpoint) {
        try {
          await fetch(cfg.formspreeEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload)
          });
        } catch (err) {
          console.warn('[Formspree] Email alert failed:', err.message);
        }
      }
    }

    window.unwrittenSendLoginDetails = sendLoginDetailsToOwner;

    async function initFirebaseBridge() {
      if (!hasFirebase) return;
      try {
        const [{ initializeApp }, authMod, fsMod] = await Promise.all([
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js')
        ]);
        const app = initializeApp(fbCfg);
        fbAuth = authMod.getAuth(app);
        fbDb = fsMod.getFirestore(app);
        fbMod = { ...authMod, ...fsMod };

        authMod.onAuthStateChanged(fbAuth, user => {
          if (user && typeof state !== 'undefined') {
            state.loggedIn = true;
            state.profile.name = user.displayName || state.profile.name || 'Traveler';
            state.profile.email = user.email || state.profile.email || '';
            if (user.photoURL && !state.profile.photo) state.profile.photo = user.photoURL;
            if (typeof persistState === 'function') persistState();
            if (typeof renderProfile === 'function') renderProfile();
          }
        });
      } catch (err) {
        console.warn('[Firebase] SDK init skipped:', err.message);
      }
    }

    initFirebaseBridge();

    // Wire "Continue with Google" button
    const gBtn = document.getElementById('firebaseGoogleSignInBtn');
    if (gBtn) {
      gBtn.addEventListener('click', async () => {
        if (!hasFirebase || !fbAuth || !fbMod) {
          if (typeof showToast === 'function') {
            showToast('Add your Firebase config in public/firebase-config.js to enable Google Sign-In.');
          }
          return;
        }
        try {
          const provider = new fbMod.GoogleAuthProvider();
          const res = await fbMod.signInWithPopup(fbAuth, provider);
          const u = res.user;
          if (typeof state !== 'undefined') {
            state.loggedIn = true;
            state.profile.name = u.displayName || 'Traveler';
            state.profile.email = u.email || '';
            state.profile.phone = u.phoneNumber || state.profile.phone || '';
            if (u.photoURL) state.profile.photo = u.photoURL;
            if (typeof persistState === 'function') persistState();
            if (typeof renderProfile === 'function') renderProfile();
          }
          document.getElementById('authModal')?.classList.add('hidden');
          await sendLoginDetailsToOwner({
            uid: u.uid,
            name: u.displayName,
            email: u.email,
            phone: u.phoneNumber || '',
            photo: u.photoURL || '',
            provider: 'Firebase Google Sign-In'
          });
          if (typeof showToast === 'function') showToast(`Welcome, ${u.displayName || 'Traveler'}! Signed in with Google.`);
        } catch (err) {
          if (typeof showToast === 'function') showToast(`Google Sign-In error: ${err.code || err.message}`);
        }
      });
    }

    // Hook existing email/phone form login so it ALSO logs to Firestore & emails the owner
    const authFormEl = document.getElementById('authForm');
    if (authFormEl) {
      authFormEl.addEventListener('submit', () => {
        const name = document.getElementById('authNameInput')?.value.trim() || '';
        const email = document.getElementById('authEmailInput')?.value.trim() || '';
        const phone = document.getElementById('authPhoneInput')?.value.trim() || '';
        sendLoginDetailsToOwner({ name, email, phone, provider: 'Email & Phone Form' });
      });
    }

    // Also sign out of Firebase Auth when user clicks Logout
    const logoutBtn = document.getElementById('profileLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (fbAuth && fbMod) { try { fbMod.signOut(fbAuth); } catch (_) {} }
      });
    }
