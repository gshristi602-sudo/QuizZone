import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) return;

    const snap = await getDoc(doc(db, "settings", user.uid));

    if (!snap.exists()) return;

    const s = snap.data();

    applyTheme(s);

});

function applyTheme(s){

    document.body.classList.toggle("dark-mode", s.darkMode);

    document.body.classList.remove(
        "theme-blue",
        "theme-purple",
        "theme-green",
        "theme-orange"
    );

    document.body.classList.add("theme-" + (s.themeColor || "blue"));

    document.body.classList.remove(
        "font-small",
        "font-medium",
        "font-large"
    );

    document.body.classList.add("font-" + (s.fontSize || "medium"));

    document.documentElement.style.fontSize =
        s.fontSize === "small"
            ? "14px"
            : s.fontSize === "large"
            ? "18px"
            : "16px";

    const root = document.documentElement;

    switch (s.themeColor) {

        case "purple":
            root.style.setProperty("--primary", "#7c3aed");
            root.style.setProperty("--secondary", "#a855f7");
            break;

        case "green":
            root.style.setProperty("--primary", "#16a34a");
            root.style.setProperty("--secondary", "#22c55e");
            break;

        case "orange":
            root.style.setProperty("--primary", "#ea580c");
            root.style.setProperty("--secondary", "#fb923c");
            break;

        default:
            root.style.setProperty("--primary", "#2563eb");
            root.style.setProperty("--secondary", "#60a5fa");

    }

}