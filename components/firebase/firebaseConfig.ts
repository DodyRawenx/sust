// firebase/firebaseConfig.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC_tHEmxhLpeVI8nsxmkd1eF8oWohY_iTU",
  authDomain: "sust-4c564.firebaseapp.com",
  projectId: "sust-4c564",
  storageBucket: "sust-4c564.firebasestorage.app",
  messagingSenderId: "611166475497",
  appId: "1:611166475497:web:9b15b7a9fecd7fc4804c78"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);