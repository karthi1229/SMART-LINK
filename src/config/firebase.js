import { getApp, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUAr4C66Xe0-1y_6c1Qxzm7uwD5W3jDVA",
  authDomain: "smartlink-d2caa.firebaseapp.com",
  projectId: "smartlink-d2caa",
  storageBucket: "smartlink-d2caa.firebasestorage.app",
  messagingSenderId: "818195652274",
  appId: "1:818195652274:web:1cfc3006f49b8c26eef3ab",
  measurementId: "G-07WZLBEF4H"
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  // If app already exists, get the existing app
  if (error.code === 'app/duplicate-app') {
    app = getApp();
  } else {
    throw error;
  }
}

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;