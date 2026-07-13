import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD9Rcm4GdZ1NkM7DsOaDYg7uXcFkzrUKuw",
  authDomain: "rush-3d149.firebaseapp.com",
  projectId: "rush-3d149",
  storageBucket: "rush-3d149.firebasestorage.app",
  messagingSenderId: "209679713873",
  appId: "1:209679713873:web:676dd947586bb277c25a70",
  measurementId: "G-L0DXL33GXV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);

// Export Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore
export const db = getFirestore(app);
