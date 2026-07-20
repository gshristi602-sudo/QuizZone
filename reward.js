
//==========================================
// QUIZZONE REWARD CENTER
//==========================================

let coins = Number(localStorage.getItem("coins")) || 2500;
let xp = Number(localStorage.getItem("xp")) || 18500;
let gems = Number(localStorage.getItem("gems")) || 42;
let level = Number(localStorage.getItem("level")) || 15;
let streak = Number(localStorage.getItem("streak")) || 7;

//==========================================
// ELEMENTS
//==========================================

const coinCount = document.getElementById("coinCount");
const xpCount = document.getElementById("xpCount");
const gemCount = document.getElementById("gemCount");
const levelCount = document.getElementById("levelCount");

const progressFill = document.getElementById("progressFill");

const streakCircle = document.querySelector(".streak-circle");

const rewardBtn = document.getElementById("dailyRewardBtn");

//==========================================
// ANIMATED COUNTER
//==========================================

function animateCounter(element, target){

let current = 0;

let step = Math.ceil(target / 80);

const timer = setInterval(()=>{

current += step;

if(current >= target){

current = target;

clearInterval(timer);

}

element.innerHTML = current.toLocaleString();

},20);

}

animateCounter(coinCount, coins);
animateCounter(xpCount, xp);
animateCounter(gemCount, gems);
animateCounter(levelCount, level);

//==========================================
// PROGRESS BAR
//==========================================

setTimeout(()=>{

progressFill.style.width="82%";

},400);

//==========================================
// STREAK ANIMATION
//==========================================

setInterval(()=>{

streakCircle.animate([

{transform:"scale(1)"},

{transform:"scale(1.08)"},

{transform:"scale(1)"}

],{

duration:900

});

},2500);

//==========================================
// DAILY REWARD
//==========================================

rewardBtn.onclick=()=>{

const today=new Date().toDateString();

const lastClaim=localStorage.getItem("lastReward");

if(lastClaim===today){

alert("🎁 You already claimed today's reward!");

return;

}

localStorage.setItem("lastReward",today);

coins+=200;
xp+=100;
gems+=5;

localStorage.setItem("coins",coins);
localStorage.setItem("xp",xp);
localStorage.setItem("gems",gems);

animateCounter(coinCount,coins);
animateCounter(xpCount,xp);
animateCounter(gemCount,gems);

rewardBtn.innerHTML="✅ Reward Claimed";

rewardBtn.disabled=true;

rewardBtn.style.opacity=".6";

confetti();

};

//==========================================
// LOAD BUTTON STATE
//==========================================

const today=new Date().toDateString();

if(localStorage.getItem("lastReward")==today){

rewardBtn.innerHTML="✅ Reward Claimed";

rewardBtn.disabled=true;

rewardBtn.style.opacity=".6";

}

//==========================================
// FLOATING PARTICLES
//==========================================

function createParticle(){

const p=document.createElement("div");

p.innerHTML="✨";

p.style.position="fixed";

p.style.left=Math.random()*100+"vw";

p.style.top="100vh";

p.style.fontSize=(15+Math.random()*20)+"px";

p.style.pointerEvents="none";

p.style.zIndex="999";

document.body.appendChild(p);

p.animate([

{transform:"translateY(0)",opacity:1},

{transform:"translateY(-110vh)",opacity:0}

],{

duration:6000+Math.random()*3000

});

setTimeout(()=>{

p.remove();

},9000);

}

setInterval(createParticle,800);

//==========================================
// SIMPLE CONFETTI
//==========================================

function confetti(){

for(let i=0;i<120;i++){

const c=document.createElement("div");

c.style.position="fixed";

c.style.width="10px";

c.style.height="10px";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.background=`hsl(${Math.random()*360},90%,60%)`;

c.style.borderRadius="50%";

c.style.zIndex="9999";

document.body.appendChild(c);

c.animate([

{

transform:"translateY(0) rotate(0deg)"

},

{

transform:`translateY(${window.innerHeight+100}px)
rotate(${720*Math.random()}deg)`

}

],{

duration:2500+Math.random()*1500

});

setTimeout(()=>{

c.remove();

},4000);

}

}

//==========================================
// ACTION CARD CLICK EFFECT
//==========================================

document.querySelectorAll(".action-card").forEach(card=>{

card.onclick=()=>{

card.animate([

{transform:"scale(1)"},

{transform:"scale(.95)"},

{transform:"scale(1)"}

],{

duration:250

});

};

});

//==========================================
// FEATURE BUTTON
//==========================================

document.querySelector(".featured button").onclick=()=>{

alert("🏆 Legendary Rewards will unlock when you reach Level 20.");

};

//==========================================
// AUTO SAVE
//==========================================

window.addEventListener("beforeunload",()=>{

localStorage.setItem("coins",coins);
localStorage.setItem("xp",xp);
localStorage.setItem("gems",gems);
localStorage.setItem("level",level);
localStorage.setItem("streak",streak);

});
//==========================================
// TREASURE CHESTS
//==========================================

const rewards={

wood:[
{coins:50,xp:20,gems:0},
{coins:80,xp:30,gems:1},
{coins:100,xp:50,gems:0}
],

silver:[
{coins:150,xp:100,gems:2},
{coins:180,xp:120,gems:3},
{coins:200,xp:150,gems:4}
],

gold:[
{coins:300,xp:250,gems:6},
{coins:350,xp:300,gems:8},
{coins:400,xp:350,gems:10}
],

diamond:[
{coins:700,xp:600,gems:25},
{coins:800,xp:700,gems:30},
{coins:1000,xp:900,gems:40}
]

};

document.querySelectorAll(".openChest").forEach(btn=>{

btn.onclick=function(){

const card=this.parentElement;

const type=card.dataset.type;

card.animate([

{transform:"scale(1)"},

{transform:"scale(.9) rotate(-5deg)"},

{transform:"scale(1.05)"},

{transform:"scale(1)"}

],{

duration:800

});

const reward=rewards[type][Math.floor(Math.random()*rewards[type].length)];

coins+=reward.coins;

xp+=reward.xp;

gems+=reward.gems;

localStorage.setItem("coins",coins);
localStorage.setItem("xp",xp);
localStorage.setItem("gems",gems);

coinCount.innerHTML=coins.toLocaleString();
xpCount.innerHTML=xp.toLocaleString();
gemCount.innerHTML=gems.toLocaleString();

confetti();

setTimeout(()=>{

alert(
`🎉 Chest Opened!

🪙 Coins : +${reward.coins}

⭐ XP : +${reward.xp}

💎 Gems : +${reward.gems}`
);

},700);

};

});