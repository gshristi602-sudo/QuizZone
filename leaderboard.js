import { auth, db } from "./firebase.js";

import {
collection,
getDocs,
query,
orderBy
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const tbody=document.getElementById("leaderboardBody");

const dashboardBtn=document.getElementById("dashboard");

const playAgainBtn=document.getElementById("playAgain");

let currentUser=null;

auth.onAuthStateChanged(async(user)=>{

    if(!user){

        window.location.href="login.html";
        return;

    }

    currentUser=user;

    loadLeaderboard();

});

async function loadLeaderboard(){

    tbody.innerHTML=`
    <tr>
        <td colspan="7">Loading Leaderboard...</td>
    </tr>
    `;

    try{

        const q=query(
            collection(db,"leaderboard"),
            orderBy("highestScore","desc"),
            orderBy("xp","desc")
        );

        const snapshot=await getDocs(q);

        tbody.innerHTML="";

        let rank=1;

        snapshot.forEach(doc=>{

            if(rank>10) return;

            const player=doc.data();

            const tr=document.createElement("tr");

            if(player.uid===currentUser.uid){

                tr.style.background="#eef4ff";
                tr.style.fontWeight="600";

            }

            tr.innerHTML=`

            <td>#${rank}</td>

            <td style="display:flex;align-items:center;gap:12px;justify-content:center;">

            <img
            src="${player.photo || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(player.name || 'User')}"
            width="45"
            height="45"
            style="border-radius:50%;object-fit:cover;">

            <span>${player.name || "Anonymous"}</span>

            </td>

            <td>${player.level || 1}</td>

            <td>${player.badge || "Bronze"}</td>

            <td>${player.xp || 0}</td>

            <td>${player.coins || 0}</td>

            <td>${player.highestScore || 0}</td>

            `;

            tbody.appendChild(tr);

            rank++;

        });

        if(rank===1){

            tbody.innerHTML=`
            <tr>
                <td colspan="7">
                    No leaderboard data available.
                </td>
            </tr>
            `;

        }

    }

    catch(error){

        console.error(error);

        tbody.innerHTML=`
        <tr>
            <td colspan="7">
                Failed to load leaderboard.
            </td>
        </tr>
        `;

    }

}

dashboardBtn.onclick=()=>{

    window.location.href="dashboard.html";

};

playAgainBtn.onclick=()=>{

    const result=JSON.parse(localStorage.getItem("quizResult"));

    if(result){

        window.location.href=
        `instructions.html?category=${result.category}`;

    }else{

        window.location.href="index.html";

    }

};