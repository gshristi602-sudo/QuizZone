// Firebase App
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

// Firebase Authentication
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Cloud Firestore
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Your Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyAjW-lqUlMno_AJKLMkQCMBJzIALNzbJRc",
    authDomain: "quizzone-e9245.firebaseapp.com",
    projectId: "quizzone-e9245",
    storageBucket: "quizzone-e9245.firebasestorage.app",
    messagingSenderId: "458410768061",
    appId: "1:458410768061:web:e2c437cb442eb11a5d69d4",
    measurementId: "G-4N345CS61P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const db = getFirestore(app);

// Export
export { auth, db };