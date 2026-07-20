import { auth, db } from "./firebase.js";

import {
doc,
getDoc
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const studentName=document.getElementById("studentName");
const category=document.getElementById("category");
const score=document.getElementById("score");
const percentage=document.getElementById("percentage");
const grade=document.getElementById("grade");
const certificateId=document.getElementById("certificateId");
const date=document.getElementById("date");

const downloadBtn=document.getElementById("download");
const printBtn=document.getElementById("print");
const dashboardBtn=document.getElementById("dashboard");

const result=JSON.parse(localStorage.getItem("quizResult"));

if(!result){

window.location.href="index.html";

}

auth.onAuthStateChanged(async(user)=>{

if(!user){

window.location.href="login.html";
return;

}

const userRef=doc(db,"users",user.uid);

const snap=await getDoc(userRef);

if(snap.exists()){

const userData=snap.data();

studentName.innerHTML=userData.name || "QuizZone Student";

}else{

studentName.innerHTML="QuizZone Student";

}

category.innerHTML=
result.category.charAt(0).toUpperCase()+
result.category.slice(1);

score.innerHTML=
`${result.score} / ${result.totalQuestions}`;

percentage.innerHTML=
result.percentage+"%";

grade.innerHTML=result.grade;

certificateId.innerHTML=
"QZ-"+
Date.now().toString().slice(-8);

const today=new Date();

date.innerHTML=
today.toLocaleDateString();

});