// utils/firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// 🔧 Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXJP8pKPY3aBr7uH_3_QhlSpMNxnlMKFA",
  authDomain: "tout-s-routes.firebaseapp.com",
  projectId: "tout-s-routes",
  storageBucket: "tout-s-routes.appspot.com",
  messagingSenderId: "52915474282",
  appId: "1:52915474282:web:41f182f6e526bd65011f13",
  measurementId: "G-QJGEJYLJC1"
};

// Initialize Firebase (safe guard against re-init)
const app = initializeApp(firebaseConfig);

// Initialize SDK services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
