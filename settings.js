import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const logoutBtn = document.getElementById("logoutBtn");

const darkMode = document.getElementById("darkMode");
const animationToggle = document.getElementById("animationToggle");
const themeColor = document.getElementById("themeColor");
const fontSize = document.getElementById("fontSize");

const difficulty = document.getElementById("difficulty");
const questions = document.getElementById("questions");
const timerToggle = document.getElementById("timerToggle");
const autoNext = document.getElementById("autoNext");
const soundToggle = document.getElementById("soundToggle");

const dailyReminder = document.getElementById("dailyReminder");
const weeklyChallenge = document.getElementById("weeklyChallenge");
const achievementAlert = document.getElementById("achievementAlert");
const rewardNotification = document.getElementById("rewardNotification");

const storyDifficulty = document.getElementById("storyDifficulty");
const musicToggle = document.getElementById("musicToggle");
const miniGameSound = document.getElementById("miniGameSound");
const confettiToggle = document.getElementById("confettiToggle");

const rewardAnimation = document.getElementById("rewardAnimation");
const rewardReminder = document.getElementById("rewardReminder");
const rewardHistory = document.getElementById("rewardHistory");

const languageSelect = document.getElementById("languageSelect");

const rememberLogin = document.getElementById("rememberLogin");
const autoLogin = document.getElementById("autoLogin");

const clearHistory = document.getElementById("clearHistory");
const clearCache = document.getElementById("clearCache");

let uid = "";

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    uid = user.uid;

    const ref = doc(db, "settings", uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {

        const s = snap.data();

        darkMode.checked = s.darkMode ?? false;
        animationToggle.checked = s.animation ?? true;

        themeColor.value = s.themeColor ?? "blue";
        fontSize.value = s.fontSize ?? "medium";

        difficulty.value = s.difficulty ?? "Medium";
        questions.value = s.questions ?? 20;

        timerToggle.checked = s.timer ?? true;
        autoNext.checked = s.autoNext ?? false;
        soundToggle.checked = s.sound ?? true;

        dailyReminder.checked = s.dailyReminder ?? true;
        weeklyChallenge.checked = s.weeklyChallenge ?? true;
        achievementAlert.checked = s.achievementAlert ?? true;
        rewardNotification.checked = s.rewardNotification ?? true;

        storyDifficulty.value = s.storyDifficulty ?? "Medium";

        musicToggle.checked = s.music ?? true;
        miniGameSound.checked = s.gameSound ?? true;
        confettiToggle.checked = s.confetti ?? true;

        rewardAnimation.checked = s.rewardAnimation ?? true;
        rewardReminder.checked = s.rewardReminder ?? true;
        rewardHistory.checked = s.rewardHistory ?? true;

        languageSelect.value = s.language ?? "English";

        rememberLogin.checked = s.rememberLogin ?? true;
        autoLogin.checked = s.autoLogin ?? false;

        applyTheme();
        loadStatistics();

    } else {

        await setDoc(ref, {

            darkMode: false,
            animation: true,
            themeColor: "blue",
            fontSize: "medium",

            difficulty: "Medium",
            questions: 20,

            timer: true,
            autoNext: false,
            sound: true,

            dailyReminder: true,
            weeklyChallenge: true,
            achievementAlert: true,
            rewardNotification: true,

            storyDifficulty: "Medium",

            music: true,
            gameSound: true,
            confetti: true,

            rewardAnimation: true,
            rewardReminder: true,
            rewardHistory: true,

            language: "English",

            rememberLogin: true,
            autoLogin: false

        });

        applyTheme();
        loadStatistics();

    }

});
async function saveSettings(){

    if(!uid) return;

    await updateDoc(doc(db,"settings",uid),{

        darkMode:darkMode.checked,
        animation:animationToggle.checked,

        themeColor:themeColor.value,
        fontSize:fontSize.value,

        difficulty:difficulty.value,
        questions:Number(questions.value),

        timer:timerToggle.checked,
        autoNext:autoNext.checked,
        sound:soundToggle.checked,

        dailyReminder:dailyReminder.checked,
        weeklyChallenge:weeklyChallenge.checked,
        achievementAlert:achievementAlert.checked,
        rewardNotification:rewardNotification.checked,

        storyDifficulty:storyDifficulty.value,

        music:musicToggle.checked,
        gameSound:miniGameSound.checked,
        confetti:confettiToggle.checked,

        rewardAnimation:rewardAnimation.checked,
        rewardReminder:rewardReminder.checked,
        rewardHistory:rewardHistory.checked,

        language:languageSelect.value,

        rememberLogin:rememberLogin.checked,
        autoLogin:autoLogin.checked

    });

    applyTheme();

}

const controls=document.querySelectorAll("input,select");

controls.forEach(control=>{

    control.addEventListener("change",saveSettings);

});

function applyTheme(){

    document.body.classList.toggle("dark-mode",darkMode.checked);

    document.body.classList.remove(
        "theme-blue",
        "theme-purple",
        "theme-green",
        "theme-orange"
    );

    document.body.classList.add("theme-"+themeColor.value);

    document.body.classList.remove(
        "font-small",
        "font-medium",
        "font-large"
    );

    document.body.classList.add("font-"+fontSize.value);

    document.documentElement.style.fontSize=
        fontSize.value==="small"
        ?"14px"
        :fontSize.value==="large"
        ?"18px"
        :"16px";

    const root=document.documentElement;

    switch(themeColor.value){

        case "blue":

            root.style.setProperty("--primary","#2563eb");
            root.style.setProperty("--secondary","#60a5fa");

        break;

        case "purple":

            root.style.setProperty("--primary","#7c3aed");
            root.style.setProperty("--secondary","#a855f7");

        break;

        case "green":

            root.style.setProperty("--primary","#16a34a");
            root.style.setProperty("--secondary","#22c55e");

        break;

        case "orange":

            root.style.setProperty("--primary","#ea580c");
            root.style.setProperty("--secondary","#fb923c");

        break;

    }

    if(animationToggle.checked){

        document.body.style.transition=".4s";

    }else{

        document.body.style.transition="none";

    }

}
logoutBtn.addEventListener("click", async (e) => {

    e.preventDefault();

    const ok = confirm("Are you sure you want to logout?");

    if (!ok) return;

    await signOut(auth);

    window.location.href = "login.html";

});

clearCache.addEventListener("click", () => {

    const ok = confirm("Clear local app cache?");

    if (!ok) return;

    localStorage.clear();

    alert("Cache Cleared Successfully!");

    location.reload();

});

clearHistory.addEventListener("click", () => {

    const ok = confirm("Delete Quiz History?");

    if (!ok) return;

    localStorage.removeItem("quizHistory");
    localStorage.removeItem("quizScore");
    localStorage.removeItem("quizResult");

    alert("Quiz History Deleted!");

});

async function loadStatistics(){

    if(!uid) return;

    const snap = await getDoc(doc(db,"users",uid));

    if(!snap.exists()) return;

    const data = snap.data();

    document.getElementById("quizPlayed").textContent =
        data.totalQuiz || 0;

    document.getElementById("highestScore").textContent =
        (data.highestScore || 0) + "%";

    document.getElementById("averageScore").textContent =
        (data.averageScore || 0) + "%";

    document.getElementById("storyProgress").textContent =
        (data.storyProgress || 0) + "%";

    document.getElementById("achievementCount").textContent =
        data.achievement || 0;

    document.getElementById("gamePlayed").textContent =
        data.gamesPlayed || 0;

}