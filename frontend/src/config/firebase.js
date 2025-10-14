import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyC9fmw0bbm3jtF-17ZvhLE9rtvZ5G6B1IU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "company-registration-mod-e9820.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "company-registration-mod-e9820",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "company-registration-mod-e9820.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "326440930449",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:326440930449:web:b9ab685b5972b447610330",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-22N7KX0LVN"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };
export default app;

