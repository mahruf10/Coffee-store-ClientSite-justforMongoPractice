// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCk1pzfv6ideNfsRG-NWL_iVkHGFZhmcfg",
  authDomain: "coffee-shop-e0fdb.firebaseapp.com",
  projectId: "coffee-shop-e0fdb",
  storageBucket: "coffee-shop-e0fdb.firebasestorage.app",
  messagingSenderId: "172811084701",
  appId: "1:172811084701:web:8b1736af52d2075ccfc574",
  measurementId: "G-FDSBZ1ZFY0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);