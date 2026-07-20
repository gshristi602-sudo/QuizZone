import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {

            const data = userSnap.data();

            const setText = (id, value) => {
                const el = document.getElementById(id);
                if (el) el.textContent = value;
            };

            const setImage = (id, src) => {
                const img = document.getElementById(id);
                if (img && src) img.src = src;
            };

            // Profile
            setText("userName", data.name || "User");
            setText("userEmail", data.email || user.email);

            // Optional IDs (if your HTML uses these)
            setText("profileName", data.name || "User");
            setText("username", data.name || "User");

            setImage("profileImage", data.photo);

            // Stats
            setText("xp", data.xp || 0);
            setText("coins", data.coins || 0);
            setText("level", data.level || 1);
            setText("streak", data.streak || 0);
            setText("accuracy", (data.accuracy || 0) + "%");
            setText("highestScore", data.highestScore || 0);

            // Dashboard IDs (if reused)
            setText("totalXP", data.xp || 0);
            setText("totalCoins", data.coins || 0);
            setText("quizPlayed", data.quizzesPlayed || 0);

            // Progress
            const progress = document.getElementById("progressFill");
            const progressText = document.getElementById("progressText");

            if (progress) {

                const xp = data.xp || 0;
                const level = data.level || 1;

                const maxXP = level * 100;
                const percent = Math.min((xp / maxXP) * 100, 100);

                progress.style.width = percent + "%";

                if (progressText) {
                    progressText.textContent = `${xp} / ${maxXP} XP`;
                }

            }

        } else {

            console.log("User document not found.");

        }

    } catch (error) {

        console.error("Profile Error:", error);

    }

});