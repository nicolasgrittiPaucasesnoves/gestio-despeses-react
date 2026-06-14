import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyChBq_FGvETP3FMNdo8GNtEZYzYEWDl6Hw",
  authDomain: "gestio-despeses.firebaseapp.com",
  projectId: "gestio-despeses",
  storageBucket: "gestio-despeses.firebasestorage.app",
  messagingSenderId: "576350550619",
  appId: "1:576350550619:web:9806d78bea3a7b03be9d7e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;