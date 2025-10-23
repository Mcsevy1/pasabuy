// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsGzK67UgW-8p6Zf3cj6_2_HDQXWZmGd8",
  authDomain: "pasabuy-10c5e.firebaseapp.com",
  projectId: "pasabuy-10c5e",
  storageBucket: "pasabuy-10c5e.firebasestorage.app",
  messagingSenderId: "962393638877",
  appId: "1:962393638877:web:446bc6e51fce852a39d834",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
