import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA5KHHRs_0eMxKUECR6k9034teYZLOyu-c",
  authDomain: "movie-ai-app-6d580.firebaseapp.com",
  projectId: "movie-ai-app-6d580",
  storageBucket: "movie-ai-app-6d580.firebasestorage.app",
  messagingSenderId: "828307674340",
  appId: "1:828307674340:web:7424b99e74169ef64a48f1",
  measurementId: "G-YGQL2BXD8P"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);