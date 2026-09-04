import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, type Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAhb5ihmK6rbvaodk_tqA8QKzoLERDUlwM",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "backend-4c12f.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "backend-4c12f",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "backend-4c12f.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1007172728299",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1007172728299:web:aefd02eae976396fed55ae",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-SSRLEN6NFF",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth: Auth = getAuth(app);

let authReadyPromise: Promise<void> | null = null;

export function ensureAuth(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (auth.currentUser) return Promise.resolve();
  if (authReadyPromise) return authReadyPromise;

  authReadyPromise = (async () => {
    try {
      // Race anon sign-in against a 3.5s timeout so we never hang indefinitely
      await Promise.race([
        signInAnonymously(auth).then(() => undefined),
        new Promise<void>((_, reject) => setTimeout(() => reject(new Error("auth-timeout")), 3500)),
      ]);
    } catch {
      // Anonymous may fail if not enabled or network issues — allow Firestore to fallback to local
    } finally {
      // Small delay to let auth.currentUser propagate, but don't block forever
      if (!auth.currentUser) {
        await new Promise<void>((resolve) => setTimeout(resolve, 200));
      }
    }
  })();

  // Clear cached promise on failure so next call retries instead of hanging on rejected promise
  authReadyPromise.catch(() => {
    authReadyPromise = null;
  });

  return authReadyPromise;
}

// analytics is optional, only in browser
isSupported().then((ok) => {
  if (ok) {
    try {
      getAnalytics(app);
    } catch {
      // ignore
    }
  }
});
