import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC9fmw0bbm3jtF-17ZvhLE9rtvZ5G6B1IU",
  authDomain: "company-registration-mod-e9820.firebaseapp.com",
  projectId: "company-registration-mod-e9820",
  storageBucket: "company-registration-mod-e9820.firebasestorage.app",
  messagingSenderId: "326440930449",
  appId: "1:326440930449:web:706bdd37cd8c90ec610330",
  measurementId: "G-CMVNM01R4X"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
export default app;

