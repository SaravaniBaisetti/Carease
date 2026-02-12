import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase configuration (SAFE to expose)
const firebaseConfig = {
  apiKey: "AIzaSyClN2-RPuRryYz9vFa4lZapnP5onD6CXt8",
  authDomain: "carease-73a04.firebaseapp.com",
  projectId: "carease-73a04",
  storageBucket: "carease-73a04.firebasestorage.app",
  messagingSenderId: "303037626469",
  appId: "1:303037626469:web:3de81b04872d0af8e02e8c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth for use in login/signup
export const auth = getAuth(app);
