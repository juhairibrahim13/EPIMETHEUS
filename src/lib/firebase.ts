import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, EmailAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDqVe6BjYSM-4YfSQieLiitv59u1ahXGNY",
  authDomain: "epimetheus-fc384.firebaseapp.com",
  projectId: "epimetheus-fc384",
  storageBucket: "epimetheus-fc384.firebasestorage.app",
  messagingSenderId: "836296531979",
  appId: "1:836296531979:web:97476a45103472da80a70e",
  measurementId: "G-97D2QSM8FZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const emailProvider = new EmailAuthProvider();

// Analytics is only available in browser environments
if (typeof window !== "undefined") {
  getAnalytics(app);
}
