import { auth, db } from "./firebase.js";

import {
doc,
getDoc
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const totalXP=document.getElementById("totalXP");
const playedQuiz=document.getElementById("playedQuiz");

const dashboardBtn=document.getElementById("dashboardBtn");
const leaderboardBtn=document.getElementById("leaderboardBtn");

const searchInput=document.getElementById("searchInput");
const categoryGrid=document.getElementById("categoryGrid");

const filterButtons=document.querySelectorAll(".filter-btn");

const categories=[

{
name:"Programming",
key:"programming",
questions:40,
difficulty:"Medium",
xp:400,
image:"category-programming.png"
},

{
name:"DBMS",
key:"dbms",
questions:35,
difficulty:"Easy",
xp:350,
image:"category-dbms.png"
},

{
name:"Aptitude",
key:"aptitude",
questions:35,
difficulty:"Hard",
xp:350,
image:"category-aptitude.png"
},

{
name:"General Knowledge",
key:"gk",
questions:30,
difficulty:"Easy",
xp:300,
image:"category-gk.png"
},

{
name:"Science",
key:"science",
questions:30,
difficulty:"Medium",
xp:300,
image:"category-science.png"
},

{
name:"Sports",
key:"sports",
questions:30,
difficulty:"Easy",
xp:300,
image:"sports.png"
}

];

let userData={};

auth.onAuthStateChanged(async(user)=>{

if(!user){

window.location.href="login.html";
return;

}

const snap=await getDoc(doc(db,"users",user.uid));

if(snap.exists()){

userData=snap.data();

}

totalXP.textContent=userData.xp || 0;
playedQuiz.textContent=userData.quizzesPlayed || 0;

renderCategories(categories);

});

function renderCategories(list){

categoryGrid.innerHTML="";

list.forEach(category=>{

const progress=Math.min(
100,
Math.floor(((userData.highestScore||0)/category.questions)*100)
);

const card=document.createElement("div");

card.className="category-card";

card.innerHTML=`

<div class="card-image">

<img src="${category.image}" alt="${category.name}">

</div>

<div class="card-content">

<h3>${category.name}</h3>

<p><strong>Questions:</strong> ${category.questions}</p>

<p><strong>Difficulty:</strong> ${category.difficulty}</p>

<p><strong>Best Score:</strong> ${userData.highestScore || 0}</p>

<p><strong>Played:</strong> ${userData.quizzesPlayed || 0}</p>

<div class="progress">

<div class="progress-bar"
style="width:${progress}%"></div>

</div>

<div class="card-footer">

<div class="reward">

⭐ ${category.xp} XP

</div>

<button
class="start-btn"
data-category="${category.key}">

Start Quiz

</button>

</div>

</div>

`;

categoryGrid.appendChild(card);

});

document.querySelectorAll(".start-btn").forEach(btn=>{

btn.onclick=()=>{

window.location.href=
`instructions.html?category=${btn.dataset.category}`;

};

});

}

searchInput.addEventListener("input",()=>{

const value=searchInput.value.toLowerCase();

const filtered=categories.filter(category=>

category.name.toLowerCase().includes(value)

);

renderCategories(filtered);

});

filterButtons.forEach(button=>{

button.onclick=()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter=button.dataset.filter;

if(filter==="all"){

renderCategories(categories);
return;

}

const filtered=categories.filter(category=>

category.difficulty.toLowerCase()===filter

);

renderCategories(filtered);

};

});

dashboardBtn.onclick=()=>{

window.location.href="dashboard.html";

};

leaderboardBtn.onclick=()=>{

window.location.href="leaderboard.html";

};