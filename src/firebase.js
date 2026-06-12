import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDdVHU71fJoYvTEYGlQodKpWcvnFYtD1Rk",
  authDomain: "real-estate-app-98708.firebaseapp.com",
  projectId: "real-estate-app-98708",
  storageBucket: "real-estate-app-98708.firebasestorage.app",
  messagingSenderId: "692884657024",
  appId: "1:692884657024:web:688827004823f3737e2765",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;