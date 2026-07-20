import { auth } from "./firebase.js";

const categoryName = document.getElementById("categoryName");
const totalQuestions = document.getElementById("totalQuestions");
const quizTime = document.getElementById("quizTime");
const difficulty = document.getElementById("difficulty");
const passingMarks = document.getElementById("passingMarks");
const backBtn = document.getElementById("backBtn");
const startQuizBtn = document.getElementById("startQuizBtn");

const params = new URLSearchParams(window.location.search);
const category = (params.get("category") || "programming").toLowerCase();

const quizInfo = {

    programming:{
        name:"Programming",
        questions:10,
        time:"10 Minutes",
        difficulty:"Medium",
        passing:"60%"
    },

    gk:{
        name:"General Knowledge",
        questions:10,
        time:"10 Minutes",
        difficulty:"Easy",
        passing:"60%"
    },

    aptitude:{
        name:"Aptitude",
        questions:10,
        time:"15 Minutes",
        difficulty:"Hard",
        passing:"60%"
    },

    science:{
        name:"Science",
        questions:10,
        time:"10 Minutes",
        difficulty:"Easy",
        passing:"60%"
    },

    sports:{
        name:"Sports",
        questions:10,
        time:"10 Minutes",
        difficulty:"Easy",
        passing:"60%"
    },

    dbms:{
        name:"DBMS",
        questions:10,
        time:"10 Minutes",
        difficulty:"Medium",
        passing:"60%"
    }

};

const currentQuiz = quizInfo[category] || quizInfo.programming;

categoryName.innerHTML = currentQuiz.name;
totalQuestions.innerHTML = currentQuiz.questions;
quizTime.innerHTML = currentQuiz.time;
difficulty.innerHTML = currentQuiz.difficulty;
passingMarks.innerHTML = currentQuiz.passing;

auth.onAuthStateChanged(user=>{

    if(!user){

        window.location.href="login.html";

    }

});

backBtn.addEventListener("click",()=>{

    window.location.href="index.html";

});

startQuizBtn.addEventListener("click",()=>{

    window.location.href=`quiz.html?category=${category}`;

});