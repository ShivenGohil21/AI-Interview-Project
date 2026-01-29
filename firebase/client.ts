// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYE42QA3VI2G9zF_bYr6rE3_rLdaKlNuA",
  authDomain: "prepwise-3e03a.firebaseapp.com",
  projectId: "prepwise-3e03a",
  storageBucket: "prepwise-3e03a.firebasestorage.app",
  messagingSenderId: "446522288520",
  appId: "1:446522288520:web:9217c89a252be50685323d",
  measurementId: "G-4TBQW5MS9G"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);
export const auth: Auth = getAuth(app);
export const db = getFirestore(app);