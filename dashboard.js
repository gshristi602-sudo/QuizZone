// ===============================
// QUIZZONE DASHBOARD
// Part 1
// ===============================

// Get Quiz History
let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

// Global Stats
let totalXP = Number(localStorage.getItem("totalXP")) || 0;
let totalCoins = Number(localStorage.getItem("totalCoins")) || 0;
let streak = Number(localStorage.getItem("streak")) || 0;

// Total Quiz Played
let quizPlayed = history.length;

// Highest Score
let highestScore = 0;

// Average Accuracy
let totalPercentage = 0;

history.forEach(item => {

    if(item.percentage > highestScore){
        highestScore = item.percentage;
    }

    totalPercentage += item.percentage;

});

let accuracy = quizPlayed === 0 ? 0 : Math.round(totalPercentage / quizPlayed);

// ===============================
// LEVEL SYSTEM
// ===============================

let level = Math.floor(totalXP / 500) + 1;

let currentXP = totalXP % 500;

let levelProgress = Math.round((currentXP / 500) * 100);

// ===============================
// RANK SYSTEM
// ===============================

let rank = "Beginner";

if(totalXP >= 10000){

    rank = "Legend";

}
else if(totalXP >= 7000){

    rank = "Master";

}
else if(totalXP >= 5000){

    rank = "Expert";

}
else if(totalXP >= 3000){

    rank = "Advanced";

}
else if(totalXP >= 1500){

    rank = "Intermediate";

}

// ===============================
// UPDATE DASHBOARD CARDS
// ===============================

function setValue(id,value){

    const element = document.getElementById(id);

    if(element){

        element.innerHTML = value;

    }

}

setValue("totalXP", totalXP);
setValue("totalCoins", totalCoins);
setValue("quizPlayed", quizPlayed);
setValue("streak", streak);
setValue("accuracy", accuracy + "%");
setValue("highestScore", highestScore + "%");

// ===============================
// LEVEL CARD
// ===============================

setValue("currentRank", rank);

const levelNumber = document.getElementById("levelNumber");

if(levelNumber){

    levelNumber.innerHTML = level;

}

const progress = document.getElementById("levelProgress");

if(progress){

    progress.style.width = levelProgress + "%";

}

const progressText = document.getElementById("levelText");

if(progressText){

    progressText.innerHTML =
    currentXP + " / 500 XP";

}
// ===========================================
// DASHBOARD PART 2
// Category Stats + History
// ===========================================

// Category Statistics
const categoryStats = {};

let totalTime = 0;

history.forEach(quiz => {

    if (!categoryStats[quiz.category]) {

        categoryStats[quiz.category] = {
            played: 0,
            totalPercentage: 0,
            best: 0
        };

    }

    categoryStats[quiz.category].played++;

    categoryStats[quiz.category].totalPercentage += quiz.percentage;

    if (quiz.percentage > categoryStats[quiz.category].best) {

        categoryStats[quiz.category].best = quiz.percentage;

    }

    totalTime += Number(quiz.time || 0);

});

// Update Table
function updateCategory(id, field, value) {

    const element = document.getElementById(id);

    if (element) {

        element.innerHTML = value;

    }

}

const categories = [
    "programming",
    "dbms",
    "aptitude",
    "gk",
    "science",
    "sports"
];

categories.forEach(category => {

    const data = categoryStats[category];

    if (data) {

        updateCategory(category + "Played", "", data.played);

        updateCategory(
            category + "Best",
            "",
            data.best + "%"
        );

        updateCategory(
            category + "Average",
            "",
            Math.round(
                data.totalPercentage / data.played
            ) + "%"
        );

    } else {

        updateCategory(category + "Played", "", 0);
        updateCategory(category + "Best", "", "0%");
        updateCategory(category + "Average", "", "0%");

    }

});

// ===========================================
// Favourite Category
// ===========================================

let favourite = "None";
let favouritePlayed = 0;

Object.keys(categoryStats).forEach(category => {

    if (categoryStats[category].played > favouritePlayed) {

        favourite = category;

        favouritePlayed = categoryStats[category].played;

    }

});

document.getElementById("favoriteCategory").innerHTML = favourite;

document.getElementById("favoritePlayed").innerHTML =
favouritePlayed + " Times";

if (categoryStats[favourite]) {

    document.getElementById("favoriteAverage").innerHTML =
    Math.round(
        categoryStats[favourite].totalPercentage /
        categoryStats[favourite].played
    ) + "%";

}

// ===========================================
// Total Time Played
// ===========================================

const hours = Math.floor(totalTime / 3600);

const minutes = Math.floor((totalTime % 3600) / 60);

document.getElementById("totalTime").innerHTML =
hours + "h " + minutes + "m";

// ===========================================
// Recent Quiz History
// ===========================================

const historyContainer =
document.getElementById("historyList");

if (historyContainer) {

    historyContainer.innerHTML = "";

    history
        .slice()
        .reverse()
        .slice(0, 10)
        .forEach(item => {

            historyContainer.innerHTML += `

            <div class="history-item">

                <div>

                    <h3>${item.category.toUpperCase()}</h3>

                    <p>${item.date}</p>

                </div>

                <div class="history-score">

                    <h2>${item.percentage}%</h2>

                    <p>⭐ ${item.xp} XP</p>

                </div>

            </div>

            `;

        });

}
// ==========================================
// DASHBOARD PART 3
// Chart + Achievements + Leaderboard
// ==========================================

// Weekly Progress Chart

const weeklyScores = [0,0,0,0,0,0,0];

history.forEach(item=>{

    const day = new Date(item.date).getDay();

    if(!isNaN(day)){

        weeklyScores[day]+=item.percentage;

    }

});

const chartCanvas=document.getElementById("progressChart");

if(chartCanvas){

new Chart(chartCanvas,{

type:"line",

data:{

labels:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],

datasets:[{

label:"Weekly Performance",

data:weeklyScores,

fill:false,

borderWidth:3,

tension:.4

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:true
}

},

scales:{

y:{

beginAtZero:true,

max:100

}

}

}

});

}

// ==========================================
// Achievements
// ==========================================

const achievements=[];

if(totalXP>=500){

achievements.push("⭐ XP Collector");

}

if(totalXP>=2000){

achievements.push("🚀 Rising Star");

}

if(totalXP>=5000){

achievements.push("🔥 Quiz Master");

}

if(totalXP>=10000){

achievements.push("👑 Legend");

}

if(streak>=7){

achievements.push("📅 Weekly Warrior");

}

if(highestScore===100){

achievements.push("💯 Perfect Score");

}

const achievementCards=document.querySelectorAll(".achievement");

achievementCards.forEach((card,index)=>{

if(achievements[index]){

card.style.opacity="1";

card.querySelector("h3").innerHTML=achievements[index];

}else{

card.style.opacity=".35";

}

});

// ==========================================
// Leaderboard Preview
// ==========================================

const leaderboard=document.getElementById("leaderboardList");

if(leaderboard){

leaderboard.innerHTML=`

<div class="leader-item">
<span>🥇 You</span>
<span>${totalXP} XP</span>
</div>

<div class="leader-item">
<span>🥈 Guest 1</span>
<span>${Math.max(totalXP-250,0)} XP</span>
</div>

<div class="leader-item">
<span>🥉 Guest 2</span>
<span>${Math.max(totalXP-500,0)} XP</span>
</div>

`;

}

// ==========================================
// Number Animation
// ==========================================

function animateValue(id,endValue){

const element=document.getElementById(id);

if(!element) return;

let start=0;

const duration=800;

const step=Math.max(1,Math.ceil(endValue/40));

const timer=setInterval(()=>{

start+=step;

if(start>=endValue){

start=endValue;

clearInterval(timer);

}

element.innerHTML=start;

},duration/40);

}

animateValue("totalXP",totalXP);

animateValue("totalCoins",totalCoins);

animateValue("quizPlayed",quizPlayed);

animateValue("streak",streak);

// ==========================================
// Greeting
// ==========================================

const greeting=document.getElementById("greeting");

if(greeting){

const hour=new Date().getHours();

let text="Welcome";

if(hour<12){

text="🌞 Good Morning";

}
else if(hour<17){

text="☀ Good Afternoon";

}
else{

text="🌙 Good Evening";

}

greeting.innerHTML=text;

}

// ==========================================
// Save Last Visit
// ==========================================

localStorage.setItem(
"lastVisit",
new Date().toLocaleString()
);

// ==========================================
// Dashboard Loaded
// ==========================================

console.log("QuizZone Dashboard Loaded Successfully");
// ===============================
// MISSION POPUP
// ===============================

const missionOverlay = document.getElementById("missionOverlay");
const closeMission = document.getElementById("closeMission");
const claimRewardBtn = document.getElementById("claimRewardBtn");

// Open Mission Popup
document.querySelector(".mission-card button").onclick = function () {

    missionOverlay.classList.add("active");

    loadMission();

};

// Close Popup
closeMission.onclick = function () {

    missionOverlay.classList.remove("active");

};

// Close when clicking outside
missionOverlay.onclick = function (e) {

    if (e.target === missionOverlay) {

        missionOverlay.classList.remove("active");

    }

};

// ===============================
// LOAD MISSION DATA
// ===============================

function loadMission() {

    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];

    const today = new Date().toLocaleDateString();

    let quizzes = 0;
    let xp = 0;
    let coins = 0;
    let highScore = false;

    history.forEach(item => {

        if (item.date === today) {

            quizzes++;

            xp += Number(item.xp);

            coins += Number(item.coins);

            if (item.percentage >= 90) {

                highScore = true;

            }

        }

    });

    // Update Values
    document.getElementById("quizMissionValue").innerHTML = quizzes;
    document.getElementById("xpMissionValue").innerHTML = xp;
    document.getElementById("coinMissionValue").innerHTML = coins;

    // Progress Bars
    document.getElementById("quizMissionBar").style.width =
        Math.min((quizzes / 3) * 100, 100) + "%";

    document.getElementById("xpMissionBar").style.width =
        Math.min((xp / 300) * 100, 100) + "%";

    document.getElementById("coinMissionBar").style.width =
        Math.min((coins / 150) * 100, 100) + "%";

    // High Score
    const scoreText = document.getElementById("scoreMissionStatus");

    if (highScore) {

        scoreText.innerHTML = "✅ Completed";

        scoreText.style.color = "green";

    } else {

        scoreText.innerHTML = "❌ Not Completed";

        scoreText.style.color = "red";

    }

    // Enable Reward Button
    if (quizzes >= 3 && xp >= 300 && coins >= 150 && highScore) {

        claimRewardBtn.disabled = false;

        claimRewardBtn.innerHTML = "🎁 Claim Reward";

    } else {

        claimRewardBtn.disabled = true;

        claimRewardBtn.innerHTML = "🔒 Complete All Missions";

    }

}

const rewardSuccess=document.getElementById("rewardSuccess");

claimRewardBtn.onclick=function(){

const today=new Date().toLocaleDateString();

if(localStorage.getItem("missionClaimed")==today){

alert("Reward already claimed today!");

return;

}

let totalXP=Number(localStorage.getItem("totalXP"))||0;
let totalCoins=Number(localStorage.getItem("totalCoins"))||0;

totalXP+=300;
totalCoins+=500;

localStorage.setItem("totalXP",totalXP);
localStorage.setItem("totalCoins",totalCoins);

localStorage.setItem("missionClaimed",today);

rewardSuccess.classList.add("active");

setTimeout(()=>{

rewardSuccess.classList.remove("active");

missionOverlay.classList.remove("active");

location.reload();

},2500);

}