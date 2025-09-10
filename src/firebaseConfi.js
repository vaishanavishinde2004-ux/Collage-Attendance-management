// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCVFBoITrKpwlQo61cxNCF7_kD2f0ySopE",
  authDomain: "collage-attendance-management.firebaseapp.com",
  databaseURL: "https://collage-attendance-management-default-rtdb.firebaseio.com",
  projectId: "collage-attendance-management",
  storageBucket: "collage-attendance-management.firebasestorage.app",
  messagingSenderId: "1010246160537",
  appId: "1:1010246160537:web:900a2537e5e40d1343e808",
  measurementId: "G-NXMLGVS725"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);