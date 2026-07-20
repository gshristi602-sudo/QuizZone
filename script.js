//=====================================================
// QUIZZONE SCRIPT
// VERSION 2.0
//=====================================================

//================ FIREBASE ===================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
getAuth,
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import{
getFirestore,
doc,
getDoc,
setDoc,
updateDoc,
collection,
getDocs,
addDoc,
query,
orderBy,
limit,
serverTimestamp
}from"https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

//================ CONFIG ===================

const firebaseConfig={

apiKey:"AIzaSyAjW-lqUlMno_AJKLMkQCMBJzIALNzbJRc",

authDomain:"quizzone-e9245.firebaseapp.com",

projectId:"quizzone-e9245",

storageBucket:"quizzone-e9245.firebasestorage.app",

messagingSenderId:"458410768061",

appId:"1:458410768061:web:e2c437cb442eb11a5d69d4",

measurementId:"G-4N345CS61P"

};

//================ INITIALIZE ===================

const app=initializeApp(firebaseConfig);

const auth=getAuth(app);

const db=getFirestore(app);

//================ GLOBAL VARIABLES ===================

let currentUser=null;

let userData={};

let coins=0;

let xp=0;

let level=1;

let highestScore=0;

let quizzesPlayed=0;

let badges=[];

//================ START APP ===================

document.addEventListener("DOMContentLoaded",()=>{

startQuizZone();

});

//================ MAIN FUNCTION ===================

function startQuizZone(){

checkUserLogin();

}
//=====================================================
// AUTHENTICATION
//=====================================================

async function checkUserLogin(){

onAuthStateChanged(auth,async(user)=>{

if(!user){

window.location.href="login.html";

return;

}

currentUser=user;

await loadUser();

initializeDashboard();

});

}

//=====================================================
// LOAD USER
//=====================================================

async function loadUser(){

const userRef=doc(db,"users",currentUser.uid);

const userSnap=await getDoc(userRef);

if(userSnap.exists()){

userData=userSnap.data();

coins=userData.coins||0;

xp=userData.xp||0;

level=userData.level||1;

highestScore=userData.highestScore||0;

quizzesPlayed=userData.quizzesPlayed||0;

badges=userData.badges||[];

}else{

userData={

uid:currentUser.uid,

name:currentUser.displayName||"Player",

email:currentUser.email,

photo:currentUser.photoURL||"avatar1.png",

coins:0,

xp:0,

level:1,

highestScore:0,

quizzesPlayed:0,

accuracy:0,

badges:[],

joinedAt:serverTimestamp()

};

await setDoc(userRef,userData);

coins=0;

xp=0;

level=1;

highestScore=0;

quizzesPlayed=0;

badges=[];

}

}

//=====================================================
// SAVE USER
//=====================================================

async function saveUser(){

if(!currentUser) return;

await updateDoc(doc(db,"users",currentUser.uid),{

coins,

xp,

level,

highestScore,

quizzesPlayed,

badges

});

}

//=====================================================
// INITIALIZE DASHBOARD
//=====================================================

function initializeDashboard(){

updateProfile();

setupSidebar();

setupDarkMode();

setupSearch();

setupPlayButtons();

setupCategoryCards();

setupScrollTop();

setupLogout();

setupMascot();

setupAI();

setupDailyReward();
loadLeaderboard();

showWelcome();

}
//=====================================================
// UPDATE PROFILE
//=====================================================

function updateProfile(){

const profileImage=document.getElementById("profileImage");
const userName=document.getElementById("userName");
const userLevel=document.getElementById("userLevel");
const sidebarLevel=document.getElementById("sidebarLevel");
const sidebarXP=document.getElementById("sidebarXP");
const coinCount=document.getElementById("coinCount");
const levelText=document.getElementById("levelText");
const xpFill=document.getElementById("xpFill");

if(profileImage){

profileImage.src=userData.photo||"avatar1.png";

profileImage.onerror=()=>{

profileImage.src="avatar1.png";

};

}

if(userName){

userName.textContent=userData.name||"Player";

}

if(userLevel){

userLevel.textContent="Level "+level;

}

if(sidebarLevel){

sidebarLevel.textContent="Level "+level;

}

if(levelText){

levelText.textContent="Level "+level;

}

if(sidebarXP){

sidebarXP.textContent=xp+" / 2000 XP";

}

if(coinCount){

coinCount.textContent=coins;

}

if(xpFill){

let percent=(xp/2000)*100;

if(percent>100) percent=100;

xpFill.style.width=percent+"%";

}

}

//=====================================================
// ADD COINS
//=====================================================

async function addCoins(amount){

coins+=amount;

if(coins<0){

coins=0;

}

updateProfile();

await saveUser();

}

//=====================================================
// REMOVE COINS
//=====================================================

async function removeCoins(amount){

coins-=amount;

if(coins<0){

coins=0;

}

updateProfile();

await saveUser();

}

//=====================================================
// ADD XP
//=====================================================

async function addXP(amount){

xp+=amount;

while(xp>=2000){

xp-=2000;

level++;

showNotification("🎉 Level Up! You reached Level "+level);

}

updateProfile();

await saveUser();

}

//=====================================================
// REMOVE XP
//=====================================================

async function removeXP(amount){

xp-=amount;

if(xp<0){

xp=0;

}

updateProfile();

await saveUser();

}

//=====================================================
// UPDATE HIGHEST SCORE
//=====================================================

async function updateHighestScore(score){

if(score>highestScore){

highestScore=score;

await saveUser();

}

}

//=====================================================
// QUIZ PLAYED
//=====================================================

async function increaseQuizCount(){

quizzesPlayed++;

await saveUser();

}

//=====================================================
// PROFILE REFRESH
//=====================================================

function refreshProfile(){

updateProfile();

}
//=====================================================
// SIDEBAR
//=====================================================

function setupSidebar(){

const menuBtn=document.querySelector(".menu-btn");
const sidebar=document.querySelector(".sidebar");
const overlay=document.querySelector(".sidebar-overlay");

if(!menuBtn||!sidebar) return;

menuBtn.addEventListener("click",()=>{

sidebar.classList.toggle("active");

if(overlay){

overlay.classList.toggle("show");

}

});

if(overlay){

overlay.addEventListener("click",()=>{

sidebar.classList.remove("active");

overlay.classList.remove("show");

});

}

window.addEventListener("resize",()=>{

if(window.innerWidth>992){

sidebar.classList.remove("active");

if(overlay){

overlay.classList.remove("show");

}

}

});

}

//=====================================================
// SEARCH
//=====================================================

function setupSearch(){

const input=document.getElementById("searchInput");

if(!input) return;

input.addEventListener("input",()=>{

const value=input.value.trim().toLowerCase();

document.querySelectorAll(".quiz-card,.category-card").forEach(card=>{

const text=card.innerText.toLowerCase();

card.style.display=text.includes(value)?"":"none";

});

});

}

//=====================================================
// DARK MODE
//=====================================================

function setupDarkMode(){

const btn=document.getElementById("darkMode");

const theme=localStorage.getItem("theme");

if(theme==="dark"){

document.body.classList.add("dark");

}

if(!btn) return;

btn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(

"theme",

document.body.classList.contains("dark")?"dark":"light"

);

});

}

//=====================================================
// LOGOUT
//=====================================================

function setupLogout(){

const logoutBtn=document.getElementById("logoutBtn");

if(!logoutBtn) return;

logoutBtn.addEventListener("click",async(e)=>{

e.preventDefault();

try{

await signOut(auth);

localStorage.clear();

window.location.href="login.html";

}

catch(error){

console.error(error);

showNotification("Logout failed");

}

});

}

//=====================================================
// SCROLL TO TOP
//=====================================================

function setupScrollTop(){

const topBtn=document.getElementById("topBtn");

if(!topBtn) return;

window.addEventListener("scroll",()=>{

topBtn.style.opacity=window.scrollY>300?"1":"0";
topBtn.style.pointerEvents=window.scrollY>300?"auto":"none";

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

//=====================================================
// PLAY BUTTONS
//=====================================================

function setupPlayButtons(){

const playNow=document.getElementById("playNowBtn");

if(playNow){

playNow.addEventListener("click",()=>{

window.location.href="quiz-library.html";

});

}

document.querySelectorAll(".playQuizBtn").forEach(btn=>{

btn.addEventListener("click",()=>{

const card=btn.closest("[data-category]");

if(card){

localStorage.setItem(

"selectedCategory",

card.dataset.category

);

}

window.location.href="quiz.html";

});

});

}

//=====================================================
// CATEGORY CARDS
//=====================================================

function setupCategoryCards(){

document.querySelectorAll(".category-card").forEach(card=>{

card.addEventListener("click",()=>{

localStorage.setItem(

"selectedCategory",

card.dataset.category

);

window.location.href="quiz-library.html";

});

});

}
//=====================================================
// NOTIFICATION
//=====================================================

function showNotification(message,type="success"){

const old=document.querySelector(".quizzone-toast");

if(old) old.remove();

const toast=document.createElement("div");

toast.className="quizzone-toast";

toast.innerHTML=message;

toast.style.cssText=`
position:fixed;
top:25px;
right:25px;
background:#22c55e;
color:#fff;
padding:15px 22px;
border-radius:12px;
font-size:15px;
font-weight:600;
box-shadow:0 15px 40px rgba(0,0,0,.18);
z-index:999999;
opacity:0;
transform:translateX(100px);
transition:.35s;
`;

if(type==="error"){

toast.style.background="#ef4444";

}

if(type==="warning"){

toast.style.background="#f59e0b";

}

document.body.appendChild(toast);

requestAnimationFrame(()=>{

toast.style.opacity="1";

toast.style.transform="translateX(0)";

});

setTimeout(()=>{

toast.style.opacity="0";

toast.style.transform="translateX(100px)";

setTimeout(()=>{

toast.remove();

},350);

},3000);

}
//=====================================================
// WELCOME
//=====================================================

function showWelcome(){

const userName=userData?.name || currentUser?.displayName || "Player";

const popup=document.createElement("div");

popup.innerHTML=`👋 Welcome ${userName}!`;

popup.style.position="fixed";
popup.style.top="25px";
popup.style.right="-400px";
popup.style.background="#4F46E5";
popup.style.color="#fff";
popup.style.padding="16px 24px";
popup.style.borderRadius="12px";
popup.style.fontSize="16px";
popup.style.fontWeight="600";
popup.style.boxShadow="0 10px 30px rgba(0,0,0,.2)";
popup.style.zIndex="999999";
popup.style.transition=".5s";

document.body.appendChild(popup);

setTimeout(()=>{

popup.style.right="25px";

},300);

setTimeout(()=>{

popup.style.right="-400px";

setTimeout(()=>{

popup.remove();

},500);

},3500);

}
//=====================================================
// DAILY REWARD
//=====================================================

async function setupDailyReward(){

const today=new Date().toDateString();

const lastReward=localStorage.getItem("dailyReward");

if(lastReward===today) return;

localStorage.setItem("dailyReward",today);

await addCoins(100);

await addXP(50);

showNotification("🎁 Daily Reward +100 Coins +50 XP");

}

//=====================================================
// DAILY STREAK
//=====================================================

function setupDailyStreak(){

const today=new Date().toDateString();

const lastVisit=localStorage.getItem("lastVisit");

let streak=parseInt(localStorage.getItem("streak"))||0;

if(lastVisit!==today){

streak++;

localStorage.setItem("streak",streak);

localStorage.setItem("lastVisit",today);

console.log("Current Streak :",streak);

}

}

//=====================================================
// WALKING MASCOT
//=====================================================

function setupMascot(){

const mascot=document.querySelector(".floating-mascot");

if(!mascot) return;

mascot.style.position="fixed";
mascot.style.left="0px";
mascot.style.bottom="25px";
mascot.style.zIndex="9999";
mascot.style.transition="none";

let x=0;
let direction=1;

function walk(){

const max=window.innerWidth-mascot.offsetWidth-10;

x+=2*direction;

if(x>=max){

direction=-1;

mascot.style.transform="scaleX(-1)";

}

if(x<=0){

direction=1;

mascot.style.transform="scaleX(1)";

}

mascot.style.left=x+"px";

requestAnimationFrame(walk);

}

walk();

setInterval(()=>{

mascot.animate(

[
{transform:`${direction===1?"scaleX(1)":"scaleX(-1)"} translateY(0px)`},
{transform:`${direction===1?"scaleX(1)":"scaleX(-1)"} translateY(-15px)`},
{transform:`${direction===1?"scaleX(1)":"scaleX(-1)"} translateY(0px)`}
],
{
duration:700
}
);

},5000);

}
window.addEventListener("load",()=>{

setTimeout(()=>{

showWelcome();

},3000);

});
//=====================================================
// LEADERBOARD
//=====================================================

async function updateLeaderboard(){

if(!currentUser) return;

const leaderboardRef=doc(db,"leaderboard",currentUser.uid);

await setDoc(leaderboardRef,{

uid:currentUser.uid,

name:userData.name||currentUser.displayName||"Player",

photo:userData.photo||currentUser.photoURL||"avatar1.png",

level:level,

xp:xp,

coins:coins,

highestScore:highestScore,

quizzesPlayed:quizzesPlayed,

updatedAt:serverTimestamp()

});

}

//=====================================================
// LOAD LEADERBOARD
//=====================================================

async function loadLeaderboard(){

const list=document.getElementById("leaderboardList");

if(!list) return;

list.innerHTML="<h3>Loading...</h3>";

const q=query(

collection(db,"leaderboard"),

orderBy("highestScore","desc"),

limit(10)

);

const snapshot=await getDocs(q);

list.innerHTML="";

let rank=1;

snapshot.forEach((doc)=>{

const player=doc.data();

const card=document.createElement("div");

card.className="leader-card";

card.innerHTML=`

<div class="leader-rank">

#${rank}

</div>

<img src="${player.photo||'avatar1.png'}" class="leader-img">

<div class="leader-info">

<h3>${player.name}</h3>

<p>Level ${player.level}</p>

</div>

<div class="leader-score">

${player.highestScore} pts

</div>

`;

list.appendChild(card);

rank++;

});

if(rank===1){

list.innerHTML="<p>No leaderboard data found.</p>";

}

}
//=====================================================
// SAVE QUIZ HISTORY
//=====================================================

async function saveQuizHistory(category,score,totalQuestions,timeTaken){

if(!currentUser) return;

const percentage=Math.round((score/totalQuestions)*100);

await addDoc(collection(db,"quizHistory"),{

uid:currentUser.uid,

name:userData.name||currentUser.displayName||"Player",

photo:userData.photo||currentUser.photoURL||"avatar1.png",

category:category,

score:score,

totalQuestions:totalQuestions,

percentage:percentage,

coinsEarned:Math.floor(score*5),

xpEarned:Math.floor(score*10),

timeTaken:timeTaken,

submittedAt:serverTimestamp()

});

}
//=====================================================
// LOAD QUIZ HISTORY
//=====================================================

async function loadQuizHistory(){

const container=document.getElementById("historyList");

if(!container) return;

container.innerHTML="<p>Loading...</p>";

const q=query(

collection(db,"quizHistory"),

orderBy("submittedAt","desc"),

limit(20)

);

const snapshot=await getDocs(q);

container.innerHTML="";

snapshot.forEach((doc)=>{

const item=doc.data();

if(item.uid!==currentUser.uid) return;

const card=document.createElement("div");

card.className="history-card";

card.innerHTML=`

<div class="history-top">

<h3>${item.category}</h3>

<span>${item.percentage}%</span>

</div>

<p>Score : ${item.score}/${item.totalQuestions}</p>

<p>⭐ XP : +${item.xpEarned}</p>

<p>🪙 Coins : +${item.coinsEarned}</p>

<p>⏱ ${item.timeTaken} sec</p>

`;

container.appendChild(card);

});

if(container.innerHTML===""){

container.innerHTML="<p>No quiz history found.</p>";

}

}
//=====================================================
// BADGES & ACHIEVEMENTS
//=====================================================

async function checkBadges(){

let unlocked=[];

//=====================================================
// FIRST QUIZ
//=====================================================

if(quizzesPlayed>=1 && !badges.includes("First Quiz")){

badges.push("First Quiz");

unlocked.push("🎉 First Quiz");

}

//=====================================================
// BEGINNER
//=====================================================

if(highestScore>=10 && !badges.includes("Beginner")){

badges.push("Beginner");

unlocked.push("🥉 Beginner");

}

//=====================================================
// INTERMEDIATE
//=====================================================

if(highestScore>=25 && !badges.includes("Intermediate")){

badges.push("Intermediate");

unlocked.push("🥈 Intermediate");

}

//=====================================================
// EXPERT
//=====================================================

if(highestScore>=40 && !badges.includes("Expert")){

badges.push("Expert");

unlocked.push("🥇 Expert");

}

//=====================================================
// QUIZ MASTER
//=====================================================

if(highestScore>=50 && !badges.includes("Quiz Master")){

badges.push("Quiz Master");

unlocked.push("👑 Quiz Master");

}

//=====================================================
// XP MASTER
//=====================================================

if(level>=10 && !badges.includes("XP Master")){

badges.push("XP Master");

unlocked.push("⭐ XP Master");

}

//=====================================================
// COIN COLLECTOR
//=====================================================

if(coins>=1000 && !badges.includes("Coin Collector")){

badges.push("Coin Collector");

unlocked.push("🪙 Coin Collector");

}

//=====================================================
// QUIZ CHAMPION
//=====================================================

if(quizzesPlayed>=100 && !badges.includes("Quiz Champion")){

badges.push("Quiz Champion");

unlocked.push("🏆 Quiz Champion");

}

//=====================================================
// SAVE
//=====================================================

if(unlocked.length>0){

await saveUser();

showBadgePopup(unlocked);

}

}

//=====================================================
// BADGE POPUP
//=====================================================

function showBadgePopup(list){

const popup=document.createElement("div");

popup.className="badge-popup";

popup.style.cssText=`

position:fixed;
left:50%;
top:50%;
transform:translate(-50%,-50%);
background:#ffffff;
padding:25px;
border-radius:18px;
box-shadow:0 15px 45px rgba(0,0,0,.25);
z-index:999999;
text-align:center;
min-width:330px;

`;

popup.innerHTML=`

<h2 style="color:#4F46E5;margin-bottom:15px;">
🏅 Achievement Unlocked
</h2>

${list.map(b=>`<p style="font-size:18px;margin:10px 0;">${b}</p>`).join("")}

`;

document.body.appendChild(popup);

setTimeout(()=>{

popup.remove();

},3500);

}

//=====================================================
// LOAD BADGES
//=====================================================

function loadBadges(){

const container=document.getElementById("badgeContainer");

if(!container) return;

container.innerHTML="";

badges.forEach(badge=>{

const div=document.createElement("div");

div.className="badge-card";

div.innerHTML=`

🏅

<br><br>

${badge}

`;

container.appendChild(div);

});

}
//=====================================================
// AI ASSISTANT
//=====================================================

function setupAI(){

const aiBtn=document.getElementById("aiAssistant");
const aiBox=document.getElementById("aiChat");
const aiBody=document.getElementById("chatBody");
const aiInput=document.getElementById("chatInput");
const sendBtn=document.getElementById("sendMessage");

if(!aiBtn||!aiBox) return;

//================ OPEN/CLOSE ===================

aiBtn.addEventListener("click",()=>{

aiBox.classList.toggle("show");

aiInput.focus();

});

//================ SEND ===================

function sendMessage(){

const message=aiInput.value.trim();

if(message==="") return;

appendUser(message);

const reply=getAIReply(message);

setTimeout(()=>{

appendBot(reply);

},500);

aiInput.value="";

}

//================ BUTTON ===================

if(sendBtn){

sendBtn.addEventListener("click",sendMessage);

}

//================ ENTER ===================

if(aiInput){

aiInput.addEventListener("keydown",(e)=>{

if(e.key==="Enter"){

sendMessage();

}

});

}

}

//=====================================================
// USER MESSAGE
//=====================================================

function appendUser(message){

const body=document.getElementById("chatBody");

if(!body) return;

body.innerHTML+=`

<div class="user-chat">

${message}

</div>

`;

body.scrollTop=body.scrollHeight;

}

//=====================================================
// BOT MESSAGE
//=====================================================

function appendBot(message){

const body=document.getElementById("chatBody");

if(!body) return;

body.innerHTML+=`

<div class="bot-chat">

🤖 ${message}

</div>

`;

body.scrollTop=body.scrollHeight;

}

//=====================================================
// AI REPLY
//=====================================================

function getAIReply(message){

const msg=message.toLowerCase();

//================ GREETING ===================

if(msg.includes("hi")||msg.includes("hello")){

return "Hello 👋 Welcome to QuizZone.";

}

//================ JAVA ===================

if(msg.includes("java")){

return "Java is an Object-Oriented Programming language developed by Sun Microsystems.";

}

//================ HTML ===================

if(msg.includes("html")){

return "HTML is the standard language used to build webpages.";

}

//================ CSS ===================

if(msg.includes("css")){

return "CSS is used to style and design HTML pages.";

}

//================ JAVASCRIPT ===================

if(msg.includes("javascript")){

return "JavaScript makes webpages interactive.";

}

//================ DBMS ===================

if(msg.includes("dbms")){

return "DBMS stores, manages and retrieves data efficiently.";

}

//================ PYTHON ===================

if(msg.includes("python")){

return "Python is an easy and powerful programming language used in AI, ML and Web.";

}

//================ C ===================

if(msg.includes("c language")){

return "C is one of the fastest programming languages and the base of many modern languages.";

}

//================ AI ===================

if(msg.includes("ai")){

return "Artificial Intelligence enables machines to think, learn and solve problems.";

}

//================ QUIZ ===================

if(msg.includes("quiz")){

return "Choose a category and press Play Quiz to begin.";

}

//================ LEADERBOARD ===================

if(msg.includes("leaderboard")){

return "Leaderboard shows the top players based on highest score.";

}

//================ XP ===================

if(msg.includes("xp")){

return "Earn XP by completing quizzes. More XP means higher levels.";

}

//================ COINS ===================

if(msg.includes("coin")){

return "Coins are rewarded after every completed quiz.";

}

//================ BADGES ===================

if(msg.includes("badge")){

return "Complete challenges and score higher to unlock badges.";

}

//================ MOTIVATION ===================

if(msg.includes("motivate")){

return "🚀 Believe in yourself. One quiz every day makes you stronger.";

}

//================ THANKS ===================

if(msg.includes("thank")){

return "You're welcome 😊 Happy Learning!";

}

//================ DEFAULT ===================

const replies=[

"I can help you with Java, HTML, CSS, JavaScript, Python and DBMS.",

"Try asking me about quizzes, XP, coins or programming.",

"I'm learning every day 😊",

"Practice daily and your rank will improve.",

"Keep solving quizzes to unlock new badges."

];

return replies[Math.floor(Math.random()*replies.length)];

}

//=====================================================
// QUICK ACTIONS
//=====================================================

function askAI(question){

appendUser(question);

setTimeout(()=>{

appendBot(getAIReply(question));

},500);

}
//=====================================================
// QUIZ ENGINE
//=====================================================

let questions=[];

let currentQuestion=0;

let score=0;

let selectedAnswers=[];

let timer=30;

let timerInterval=null;

//=====================================================
// LOAD QUIZ
//=====================================================

async function loadQuiz(category){

try{

const response=await fetch(`questions/${category}.json`);

questions=await response.json();

questions=shuffleArray(questions);

currentQuestion=0;

score=0;

selectedAnswers=[];

showQuestion();

startTimer();

}
catch(error){

console.error(error);

showNotification("Unable to load quiz","error");

}

}

//=====================================================
// SHOW QUESTION
//=====================================================

function showQuestion(){

const q=questions[currentQuestion];

if(!q) return;

document.getElementById("questionNumber").innerHTML=`Question ${currentQuestion+1}/${questions.length}`;

document.getElementById("questionText").innerHTML=q.question;

const optionBox=document.getElementById("options");

optionBox.innerHTML="";

q.options.forEach((option,index)=>{

const div=document.createElement("div");

div.className="option";

div.innerHTML=`

<input
type="radio"
name="answer"
id="option${index}"
value="${index}"
${selectedAnswers[currentQuestion]===index?"checked":""}
>

<label for="option${index}">

${option}

</label>

`;

div.onclick=()=>selectOption(index);

optionBox.appendChild(div);

});

updateProgress();

}

//=====================================================
// SELECT ANSWER
//=====================================================

function selectOption(index){

selectedAnswers[currentQuestion]=index;

document.querySelectorAll(".option").forEach(card=>{

card.classList.remove("selected");

});

document.querySelectorAll(".option")[index].classList.add("selected");

}

//=====================================================
// NEXT
//=====================================================

function nextQuestion(){

if(selectedAnswers[currentQuestion]==null){

showNotification("Select an option first","warning");

return;

}

currentQuestion++;

if(currentQuestion>=questions.length){

finishQuiz();

return;

}

resetTimer();

showQuestion();

}

//=====================================================
// PREVIOUS
//=====================================================

function previousQuestion(){

if(currentQuestion===0) return;

currentQuestion--;

resetTimer();

showQuestion();

}

//=====================================================
// TIMER
//=====================================================

function startTimer(){

clearInterval(timerInterval);

timer=30;

updateTimer();

timerInterval=setInterval(()=>{

timer--;

updateTimer();

if(timer<=0){

nextQuestion();

}

},1000);

}

//=====================================================
// RESET TIMER
//=====================================================

function resetTimer(){

clearInterval(timerInterval);

startTimer();

}

//=====================================================
// UPDATE TIMER
//=====================================================

function updateTimer(){

const timerBox=document.getElementById("timer");

if(timerBox){

timerBox.innerHTML=`⏱ ${timer}s`;

}

}

//=====================================================
// PROGRESS BAR
//=====================================================

function updateProgress(){

const progress=document.getElementById("quizProgress");

if(!progress) return;

progress.style.width=((currentQuestion+1)/questions.length)*100+"%";

}

//=====================================================
// FINISH QUIZ
//=====================================================

async function finishQuiz(){

clearInterval(timerInterval);

score=0;

questions.forEach((q,index)=>{

if(selectedAnswers[index]===q.answer){

score++;

}

});

const percentage=Math.round((score/questions.length)*100);

const earnedCoins=score*5;

const earnedXP=score*10;

await addCoins(earnedCoins);

await addXP(earnedXP);

await increaseQuizCount();

await updateHighestScore(score);

await checkBadges();

await updateLeaderboard();

await saveQuizHistory(

localStorage.getItem("selectedCategory"),

score,

questions.length,

30*questions.length

);

localStorage.setItem("lastScore",score);

localStorage.setItem("lastPercentage",percentage);

window.location.href="result.html";

}

//=====================================================
// SHUFFLE
//=====================================================

function shuffleArray(array){

for(let i=array.length-1;i>0;i--){

const j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];

}

return array;

}

//=====================================================
// BUTTON EVENTS
//=====================================================

const nextBtn=document.getElementById("nextBtn");

if(nextBtn){

nextBtn.addEventListener("click",nextQuestion);

}

const prevBtn=document.getElementById("prevBtn");

if(prevBtn){

prevBtn.addEventListener("click",previousQuestion);

}

//=====================================================
// AUTO LOAD
//=====================================================

window.addEventListener("load",()=>{

const category=localStorage.getItem("selectedCategory");

if(category){

loadQuiz(category);

}

});
//=====================================================
// RESULT PAGE
//=====================================================

function loadResult(){

const score=parseInt(localStorage.getItem("lastScore"))||0;

const percentage=parseInt(localStorage.getItem("lastPercentage"))||0;

const total=parseInt(localStorage.getItem("totalQuestions"))||10;

const scoreBox=document.getElementById("resultScore");

const percentBox=document.getElementById("resultPercentage");

const remarkBox=document.getElementById("resultRemark");

const progress=document.getElementById("resultProgress");

if(scoreBox){

animateNumber(scoreBox,0,score);

}

if(percentBox){

animateNumber(percentBox,0,percentage,"%");

}

if(progress){

setTimeout(()=>{

progress.style.width=percentage+"%";

},300);

}

if(!remarkBox) return;

if(percentage>=90){

remarkBox.innerHTML="🏆 Outstanding Performance";

}

else if(percentage>=75){

remarkBox.innerHTML="🥇 Excellent Work";

}

else if(percentage>=60){

remarkBox.innerHTML="👍 Good Job";

}

else if(percentage>=40){

remarkBox.innerHTML="🙂 Keep Practicing";

}

else{

remarkBox.innerHTML="📚 Practice More";

}

}

//=====================================================
// ANIMATION
//=====================================================

function animateNumber(element,start,end,symbol=""){

let value=start;

const speed=20;

const timer=setInterval(()=>{

value++;

element.innerHTML=value+symbol;

if(value>=end){

clearInterval(timer);

element.innerHTML=end+symbol;

}

},speed);

}

//=====================================================
// DOWNLOAD CERTIFICATE
//=====================================================

function downloadCertificate(){

const name=userData?.name||currentUser?.displayName||"Player";

const score=localStorage.getItem("lastScore")||0;

const category=localStorage.getItem("selectedCategory")||"Quiz";

const date=new Date().toLocaleDateString();

const certificate=`

============================================

            QUIZZONE CERTIFICATE

============================================

This Certificate is Proudly Presented To

${name}

For Successfully Completing

${category.toUpperCase()} QUIZ

Score : ${score}

Date : ${date}

Congratulations!

============================================

`;

const blob=new Blob([certificate],{

type:"text/plain"

});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="QuizZone-Certificate.txt";

link.click();

}

//=====================================================
// SHARE SCORE
//=====================================================

async function shareScore(){

const score=localStorage.getItem("lastScore");

const percentage=localStorage.getItem("lastPercentage");

const text=`🎯 I scored ${score} marks (${percentage}%) on QuizZone! 🚀`;

if(navigator.share){

await navigator.share({

title:"QuizZone",

text:text

});

}else{

navigator.clipboard.writeText(text);

showNotification("Score copied to clipboard");

}

}

//=====================================================
// PLAY AGAIN
//=====================================================

function playAgain(){

window.location.href="quiz.html";

}

//=====================================================
// HOME
//=====================================================

function goHome(){

window.location.href="index.html";

}

//=====================================================
// BUTTONS
//=====================================================

const certificateBtn=document.getElementById("certificateBtn");

if(certificateBtn){

certificateBtn.addEventListener("click",downloadCertificate);

}

const shareBtn=document.getElementById("shareBtn");

if(shareBtn){

shareBtn.addEventListener("click",shareScore);

}

const againBtn=document.getElementById("playAgainBtn");

if(againBtn){

againBtn.addEventListener("click",playAgain);

}

const homeBtn=document.getElementById("homeBtn");

if(homeBtn){

homeBtn.addEventListener("click",goHome);

}

window.addEventListener("load",loadResult);
//=====================================================
// DAILY CHALLENGE
//=====================================================

const dailyChallenges=[

{
title:"Programming Basics",
category:"programming",
rewardCoins:100,
rewardXP:150
},

{
title:"DBMS Master",
category:"dbms",
rewardCoins:120,
rewardXP:170
},

{
title:"Science Challenge",
category:"science",
rewardCoins:130,
rewardXP:180
},

{
title:"Sports Challenge",
category:"sports",
rewardCoins:90,
rewardXP:120
},

{
title:"General Knowledge",
category:"gk",
rewardCoins:110,
rewardXP:160
},

{
title:"Aptitude Test",
category:"aptitude",
rewardCoins:140,
rewardXP:200
}

];

//=====================================================
// LOAD DAILY CHALLENGE
//=====================================================

function loadDailyChallenge(){

const today=new Date().getDate();

const challenge=dailyChallenges[today%dailyChallenges.length];

const title=document.getElementById("dailyTitle");

const reward=document.getElementById("dailyReward");

if(title){

title.innerHTML=challenge.title;

}

if(reward){

reward.innerHTML=`🪙 ${challenge.rewardCoins} | ⭐ ${challenge.rewardXP}`;

}

localStorage.setItem("dailyCategory",challenge.category);

}

//=====================================================
// START DAILY CHALLENGE
//=====================================================

function startDailyChallenge(){

const category=localStorage.getItem("dailyCategory");

if(!category){

showNotification("No challenge available","warning");

return;

}

localStorage.setItem("selectedCategory",category);

window.location.href="quiz.html";

}

//=====================================================
// COMPLETE DAILY CHALLENGE
//=====================================================

async function completeDailyChallenge(){

const today=new Date().toDateString();

if(localStorage.getItem("dailyCompleted")==today){

return;

}

const challenge=dailyChallenges[new Date().getDate()%dailyChallenges.length];

await addCoins(challenge.rewardCoins);

await addXP(challenge.rewardXP);

localStorage.setItem("dailyCompleted",today);

showNotification("🎉 Daily Challenge Completed!");

}

//=====================================================
// BUTTON
//=====================================================

const dailyBtn=document.getElementById("dailyChallengeBtn");

if(dailyBtn){

dailyBtn.addEventListener("click",startDailyChallenge);

}

//=====================================================
// AUTO LOAD
//=====================================================

window.addEventListener("load",()=>{

loadDailyChallenge();

});
//=====================================================
// ANALYTICS DASHBOARD
//=====================================================

async function loadAnalytics(){

const totalQuiz=document.getElementById("totalQuiz");
const totalXP=document.getElementById("totalXP");
const totalCoins=document.getElementById("totalCoins");
const bestScore=document.getElementById("bestScore");
const accuracy=document.getElementById("accuracy");
const progressChart=document.getElementById("progressChart");

if(totalQuiz){

totalQuiz.innerHTML=quizzesPlayed;

}

if(totalXP){

totalXP.innerHTML=xp;

}

if(totalCoins){

totalCoins.innerHTML=coins;

}

if(bestScore){

bestScore.innerHTML=highestScore;

}

const snapshot=await getDocs(collection(db,"quizHistory"));

let totalScore=0;

let totalQuestion=0;

let weekly=[0,0,0,0,0,0,0];

snapshot.forEach(doc=>{

const item=doc.data();

if(item.uid!==currentUser.uid) return;

totalScore+=item.score;

totalQuestion+=item.totalQuestions;

const date=item.submittedAt?.toDate?.();

if(date){

weekly[date.getDay()]+=item.score;

}

});

const percent=totalQuestion===0?0:Math.round((totalScore/totalQuestion)*100);

if(accuracy){

accuracy.innerHTML=percent+"%";

}

if(progressChart){

progressChart.innerHTML="";

weekly.forEach(value=>{

const bar=document.createElement("div");

bar.className="chart-bar";

bar.style.height=(value*8+20)+"px";

bar.title=value+" Marks";

progressChart.appendChild(bar);

});

}

}
//=====================================================
// CATEGORY PERFORMANCE
//=====================================================

async function loadCategoryPerformance(){

const container=document.getElementById("categoryStats");

if(!container) return;

container.innerHTML="";

const data={};

const snapshot=await getDocs(collection(db,"quizHistory"));

snapshot.forEach(doc=>{

const item=doc.data();

if(item.uid!==currentUser.uid) return;

if(!data[item.category]){

data[item.category]={

quiz:0,

score:0

};

}

data[item.category].quiz++;

data[item.category].score+=item.score;

});

Object.keys(data).forEach(category=>{

const card=document.createElement("div");

card.className="category-performance";

const avg=(data[category].score/data[category].quiz).toFixed(1);

card.innerHTML=`

<h3>${category.toUpperCase()}</h3>

<p>Quiz Played : ${data[category].quiz}</p>

<p>Average Score : ${avg}</p>

`;

container.appendChild(card);

});

}
window.addEventListener("load",()=>{

loadAnalytics();

loadCategoryPerformance();

});
//=====================================================
// FAVORITES
//=====================================================

let favoriteQuestions=JSON.parse(localStorage.getItem("favoriteQuestions"))||[];

//=====================================================
// TOGGLE FAVORITE
//=====================================================

function toggleFavorite(question){

const index=favoriteQuestions.findIndex(q=>q.question===question.question);

if(index===-1){

favoriteQuestions.push(question);

showNotification("❤️ Added to Favorites");

}else{

favoriteQuestions.splice(index,1);

showNotification("💔 Removed from Favorites");

}

localStorage.setItem(

"favoriteQuestions",

JSON.stringify(favoriteQuestions)

);

loadFavorites();

}

//=====================================================
// LOAD FAVORITES
//=====================================================

function loadFavorites(){

const container=document.getElementById("favoriteQuestions");

if(!container) return;

container.innerHTML="";

if(favoriteQuestions.length===0){

container.innerHTML="<p>No favorite questions yet.</p>";

return;

}

favoriteQuestions.forEach((item,index)=>{

const card=document.createElement("div");

card.className="favorite-card";

card.innerHTML=`

<h3>Question ${index+1}</h3>

<p>${item.question}</p>

<button onclick="removeFavorite(${index})">

Remove

</button>

`;

container.appendChild(card);

});

}

//=====================================================
// REMOVE FAVORITE
//=====================================================

function removeFavorite(index){

favoriteQuestions.splice(index,1);

localStorage.setItem(

"favoriteQuestions",

JSON.stringify(favoriteQuestions)

);

loadFavorites();

showNotification("Favorite Removed");

}

//=====================================================
// SAVE RECENT QUIZ
//=====================================================

function saveRecentQuiz(category){

let recent=JSON.parse(localStorage.getItem("recentQuiz"))||[];

recent.unshift({

category:category,

date:new Date().toLocaleString()

});

recent=recent.slice(0,10);

localStorage.setItem(

"recentQuiz",

JSON.stringify(recent)

);

}

//=====================================================
// LOAD RECENT QUIZZES
//=====================================================

function loadRecentQuiz(){

const container=document.getElementById("recentQuiz");

if(!container) return;

container.innerHTML="";

const recent=JSON.parse(localStorage.getItem("recentQuiz"))||[];

if(recent.length===0){

container.innerHTML="<p>No Recent Quiz</p>";

return;

}

recent.forEach(item=>{

const div=document.createElement("div");

div.className="recent-card";

div.innerHTML=`

<h4>${item.category.toUpperCase()}</h4>

<p>${item.date}</p>

`;

container.appendChild(div);

});

}

//=====================================================
// AUTO LOAD
//=====================================================

window.addEventListener("load",()=>{

loadFavorites();

loadRecentQuiz();

});
//=====================================================
// SOUND EFFECTS
//=====================================================

const clickSound=new Audio("assets/sounds/click.mp3");
const successSound=new Audio("assets/sounds/success.mp3");
const failSound=new Audio("assets/sounds/fail.mp3");

function playSound(type){

switch(type){

case "click":

clickSound.currentTime=0;
clickSound.play().catch(()=>{});

break;

case "success":

successSound.currentTime=0;
successSound.play().catch(()=>{});

break;

case "fail":

failSound.currentTime=0;
failSound.play().catch(()=>{});

break;

}

}

//=====================================================
// BUTTON SOUND
//=====================================================

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

playSound("click");

});

});

//=====================================================
// CONFETTI
//=====================================================

function launchConfetti(){

for(let i=0;i<100;i++){

const confetti=document.createElement("div");

confetti.className="confetti";

confetti.style.left=Math.random()*100+"vw";

confetti.style.background=`hsl(${Math.random()*360},100%,60%)`;

confetti.style.animationDuration=(2+Math.random()*3)+"s";

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},5000);

}

}

//=====================================================
// KEYBOARD SHORTCUTS
//=====================================================

document.addEventListener("keydown",(e)=>{

if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA") return;

switch(e.key.toLowerCase()){

case "h":

location.href="index.html";

break;

case "l":

location.href="leaderboard.html";

break;

case "p":

location.href="profile.html";

break;

case "q":

location.href="quiz-library.html";

break;

case "escape":

const ai=document.getElementById("aiChat");

if(ai){

ai.classList.remove("show");

}

break;

}

});

//=====================================================
// AUTO SAVE QUIZ
//=====================================================

function autoSaveQuiz(){

const progress={

question:currentQuestion,

answers:selectedAnswers,

time:timer

};

localStorage.setItem(

"quizProgress",

JSON.stringify(progress)

);

}

setInterval(()=>{

if(typeof currentQuestion!=="undefined"){

autoSaveQuiz();

}

},5000);

//=====================================================
// RESTORE QUIZ
//=====================================================

function restoreQuiz(){

const data=JSON.parse(localStorage.getItem("quizProgress"));

if(!data) return;

currentQuestion=data.question||0;

selectedAnswers=data.answers||[];

timer=data.time||30;

}

//=====================================================
// PERFORMANCE
//=====================================================

window.addEventListener("online",()=>{

showNotification("🌐 Internet Connected");

});

window.addEventListener("offline",()=>{

showNotification("📡 Internet Disconnected","warning");

});

//=====================================================
// FINAL SUCCESS
//=====================================================

function projectLoaded(){

console.log("%cQuizZone v2.0 Loaded Successfully","color:#4F46E5;font-size:20px;font-weight:bold;");

}

window.addEventListener("load",projectLoaded);
//=====================================================
// NOTIFICATION BADGE
//=====================================================

function createNotificationBadge(count=3){

const bell=document.querySelector(".notification i, .notification .fa-bell, .fa-bell");

if(!bell) return;

const parent=bell.parentElement;

parent.style.position="relative";

let badge=parent.querySelector(".notification-count");

if(!badge){

badge=document.createElement("span");

badge.className="notification-count";

parent.appendChild(badge);

}

updateNotificationBadge(count);

parent.addEventListener("mouseenter",()=>{

bell.style.animation="ring .6s ease";

});

}

function updateNotificationBadge(count){

const badge=document.querySelector(".notification-count");

if(!badge) return;

if(count<=0){

badge.style.display="none";

return;

}

badge.style.display="flex";

badge.innerHTML=count>99?"99+":count;

badge.animate([

{transform:"scale(0.6)"},

{transform:"scale(1.25)"},

{transform:"scale(1)"}

],{

duration:350

});

}

window.addEventListener("load",()=>{

createNotificationBadge(3);

});

// Example
// updateNotificationBadge(10);
//=====================================================
// NOTIFICATION DROPDOWN
//=====================================================

window.addEventListener("DOMContentLoaded",()=>{

const bellBtn=document.querySelector(".icon-btn");

if(!bellBtn) return;

const panel=document.createElement("div");

panel.className="notification-panel";

panel.innerHTML=`

<div class="notification-header">

<h3>🔔 Notifications</h3>

<span id="closeNotify">&times;</span>

</div>

<div class="notification-item">
🎉 Welcome to QuizZone
<small>Just now</small>
</div>

<div class="notification-item">
🏆 New Badge Unlocked
<small>5 minutes ago</small>
</div>

<div class="notification-item">
⭐ Daily Reward Available
<small>Today</small>
</div>

`;

panel.style.cssText=`
position:fixed;
top:80px;
right:30px;
width:350px;
background:#fff;
border-radius:18px;
box-shadow:0 15px 45px rgba(0,0,0,.18);
padding:18px;
display:none;
z-index:999999;
`;

document.body.appendChild(panel);

bellBtn.addEventListener("click",(e)=>{

e.stopPropagation();

panel.style.display=
panel.style.display==="block"?"none":"block";

});

document.getElementById("closeNotify").onclick=()=>{

panel.style.display="none";

};

document.addEventListener("click",()=>{

panel.style.display="none";

});

panel.addEventListener("click",(e)=>{

e.stopPropagation();

});

});