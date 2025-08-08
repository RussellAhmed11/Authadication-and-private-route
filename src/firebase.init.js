// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQeMBcj0mtFF_tBmCNyb5q7bxVUoIYLwI",
  authDomain: "auth-moha-milon-9d888.firebaseapp.com",
  projectId: "auth-moha-milon-9d888",
  storageBucket: "auth-moha-milon-9d888.firebasestorage.app",
  messagingSenderId: "215276775172",
  appId: "1:215276775172:web:dade952d93ea2161295251"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)