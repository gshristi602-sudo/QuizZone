import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Form
const signupForm = document.getElementById("signupForm");

const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const signupBtn = document.getElementById("signupBtn");

// Signup

signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullName = name.value.trim();
    const userEmail = email.value.trim();
    const userPassword = password.value.trim();
    const confirm = confirmPassword.value.trim();

    if (
        fullName === "" ||
        userEmail === "" ||
        userPassword === "" ||
        confirm === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (userPassword.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    if (userPassword !== confirm) {
        alert("Passwords do not match.");
        return;
    }

    signupBtn.disabled = true;
    signupBtn.innerHTML = "Creating Account...";

    try {

        // Create Authentication User

        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                userEmail,
                userPassword
            );

        const user = userCredential.user;

        // Update Display Name

        await updateProfile(user, {
            displayName: fullName
        });

        // Save User to Firestore

        await setDoc(doc(db, "users", user.uid), {

            uid: user.uid,

            name: fullName,

            email: userEmail,

            photo: "",

            xp: 0,

            coins: 250,

            level: 1,

            streak: 0,

            quizzesPlayed: 0,

            highestScore: 0,

            accuracy: 0,

            badges: [],

            joinedAt: serverTimestamp()

        });

        alert("🎉 Account Created Successfully!");

        window.location.href = "dashboard.html";

    }

    catch (error) {

        alert(error.message);

    }

    finally {

        signupBtn.disabled = false;

        signupBtn.innerHTML = "Create Account";

    }

});