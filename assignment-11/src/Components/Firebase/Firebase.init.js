// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCLKFoa2VjQoqEhBqx6LcAksjY3T6UPglw",
  authDomain: "assignment-11-5cc12.firebaseapp.com",
  projectId: "assignment-11-5cc12",
  storageBucket: "assignment-11-5cc12.firebasestorage.app",
  messagingSenderId: "7191667044",
  appId: "1:7191667044:web:bb0cf822f6d79a72971a71"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

 export const auth=getAuth(app);