import { auth, db } from "./firebase.js";

import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    addDoc,
    collection,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import { programmingQuestions } from "./programming.js";
import { dbmsQuestions } from "./dbms.js";
import { aptitudeQuestions } from "./aptitude.js";
import { gkQuestions } from "./gk.js";
import { scienceQuestions } from "./science.js";
import { sportsQuestions } from "./sports.js";

const quizCategory = document.getElementById("quizCategory");
const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const timer = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");

const optionButtons = [
    document.getElementById("option0"),
    document.getElementById("option1"),
    document.getElementById("option2"),
    document.getElementById("option3")
];

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const palette = document.getElementById("palette");

const params = new URLSearchParams(window.location.search);

const category = (params.get("category") || "programming").toLowerCase();

let currentUser = null;

let allQuestions = [];
let quizQuestions = [];

let currentQuestion = 0;

let selectedAnswers = [];

let correct = 0;
let wrong = 0;
let unanswered = 0;
let score = 0;

const totalQuestions = 10;

const quizTime = 600;

let remainingTime = quizTime;

let timerInterval = null;

let startTime = Date.now();

quizCategory.textContent =
category.charAt(0).toUpperCase() +
category.slice(1) +
" Quiz";

switch(category){

    case "programming":
        allQuestions=[...programmingQuestions];
        break;

    case "dbms":
        allQuestions=[...dbmsQuestions];
        break;

    case "aptitude":
        allQuestions=[...aptitudeQuestions];
        break;

    case "gk":
        allQuestions=[...gkQuestions];
        break;

    case "science":
        allQuestions=[...scienceQuestions];
        break;

    case "sports":
        allQuestions=[...sportsQuestions];
        break;

    default:
        allQuestions=[...programmingQuestions];

}

function shuffle(array){

    const arr=[...array];

    for(let i=arr.length-1;i>0;i--){

        const j=Math.floor(Math.random()*(i+1));

        [arr[i],arr[j]]=[arr[j],arr[i]];

    }

    return arr;

}

quizQuestions=shuffle(allQuestions)
.slice(0,totalQuestions);

selectedAnswers=
new Array(totalQuestions).fill(null);

auth.onAuthStateChanged((user)=>{

    if(!user){

        window.location.href="login.html";
        return;

    }

    currentUser=user;

    initializeQuiz();

});
function shuffleQuestion(question){

    const options = question.options.map((option,index)=>({
        text:option,
        original:index
    }));

    const shuffled = shuffle(options);

    const correctAnswer = shuffled.findIndex(
        option=>option.original===question.answer
    );

    return{
        ...question,
        options:shuffled.map(option=>option.text),
        answer:correctAnswer
    };

}

quizQuestions = quizQuestions.map(shuffleQuestion);

function initializeQuiz(){

    createPalette();

    showQuestion();

    updatePalette();

}
function showQuestion(){

    const question = quizQuestions[currentQuestion];

    questionCounter.innerHTML =
    `Question ${currentQuestion+1} of ${totalQuestions}`;

    questionText.innerHTML = question.question;

    progressBar.style.width =
    ((currentQuestion+1)/totalQuestions)*100 + "%";

    optionButtons.forEach((button,index)=>{

        button.innerHTML = question.options[index];

        button.classList.remove(
            "selected",
            "correct",
            "wrong"
        );

        if(selectedAnswers[currentQuestion]===index){
            

            button.classList.add("selected");

        }

        button.onclick=()=>{

            selectedAnswers[currentQuestion]=index;
            saveQuiz();

            optionButtons.forEach(btn=>
                btn.classList.remove("selected")
            );

            button.classList.add("selected");

            updatePalette();

        };

    });

    prevBtn.disabled=currentQuestion===0;

    if(currentQuestion===totalQuestions-1){

        nextBtn.style.display="none";
        submitBtn.style.display="inline-flex";

    }else{

        nextBtn.style.display="inline-flex";
        submitBtn.style.display="none";

    }

}
nextBtn.onclick=()=>{

    if(currentQuestion<totalQuestions-1){

        currentQuestion++;

        showQuestion();

        updatePalette();

    }

};

prevBtn.onclick=()=>{

    if(currentQuestion>0){

        currentQuestion--;

        showQuestion();

        updatePalette();

    }

};
function createPalette(){

    palette.innerHTML="";

    for(let i=0;i<totalQuestions;i++){

        const btn=document.createElement("button");

        btn.innerHTML=i+1;

        btn.className="palette-btn";

        btn.onclick=()=>{

            currentQuestion=i;

            showQuestion();

            updatePalette();

        };

        palette.appendChild(btn);

    }

}

function updatePalette(){

    const buttons=palette.querySelectorAll(".palette-btn");

    buttons.forEach((button,index)=>{

        button.classList.remove(
            "current",
            "answered"
        );

        if(index===currentQuestion){

            button.classList.add("current");

        }

        if(selectedAnswers[index]!=null){

            button.classList.add("answered");

        }

    });

}
function formatTime(seconds){

    const minutes=Math.floor(seconds/60);

    const secs=seconds%60;

    return `${String(minutes).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

}

function getStorageKey(){

    return `quiz_${currentUser.uid}_${category}`;

}
function saveQuiz(){

    const data={

        currentQuestion,

        selectedAnswers,

        remainingTime,

        quizQuestions

    };

    localStorage.setItem(

        getStorageKey(),

        JSON.stringify(data)

    );

}
function restoreQuiz(){

    const saved=localStorage.getItem(

        getStorageKey()

    );

    if(!saved) return;

    const data=JSON.parse(saved);

    currentQuestion=data.currentQuestion;

    selectedAnswers=data.selectedAnswers;

    remainingTime=data.remainingTime;

    quizQuestions=data.quizQuestions;

}
function startTimer(){

    timer.innerHTML=formatTime(remainingTime);

    timerInterval=setInterval(()=>{

        remainingTime--;

        timer.innerHTML=formatTime(remainingTime);

        saveQuiz();

        if(remainingTime<=0){

            clearInterval(timerInterval);

            submitQuiz();

        }

    },1000);

}
async function submitQuiz(){

    clearInterval(timerInterval);

    correct=0;
    wrong=0;
    unanswered=0;
    score=0;

    quizQuestions.forEach((question,index)=>{

        const answer=selectedAnswers[index];

        if(answer===null){

            unanswered++;

        }

        else if(answer===question.answer){

            correct++;
            score++;

        }

        else{

            wrong++;

        }

    });

    const percentage=Math.round(
        (score/totalQuestions)*100
    );

    let grade="F";

    if(percentage>=90){

        grade="A+";

    }

    else if(percentage>=80){

        grade="A";

    }

    else if(percentage>=70){

        grade="B";

    }

    else if(percentage>=60){

        grade="C";

    }

    else if(percentage>=40){

        grade="D";

    }

    const timeTaken=
    quizTime-remainingTime;
        let xp=20;
    let coins=10;
    let badge="Bronze";

    if(percentage>=90){

        xp=100;
        coins=50;
        badge="Legend";

    }

    else if(percentage>=80){

        xp=80;
        coins=40;
        badge="Diamond";

    }

    else if(percentage>=70){

        xp=60;
        coins=30;
        badge="Gold";

    }

    else if(percentage>=60){

        xp=40;
        coins=20;
        badge="Silver";

    }

    const result={

        uid:currentUser.uid,

        category,

        score,

        correct,

        wrong,

        unanswered,

        percentage,

        grade,

        xp,

        coins,

        badge,

        level:Math.floor(xp/100)+1,

        totalQuestions,

        timeTaken,

        questions:quizQuestions,

        selectedAnswers,

        submittedAt:Date.now()

    };
        localStorage.setItem(

        "quizResult",

        JSON.stringify(result)

    );

    localStorage.removeItem(

        getStorageKey()

    );
        const userRef=doc(

        db,

        "users",

        currentUser.uid

    );

    const snap=await getDoc(userRef);

    if(snap.exists()){

        const user=snap.data();

        const totalXP=(user.xp||0)+xp;

        const totalCoins=(user.coins||0)+coins;

        await updateDoc(userRef,{

            highestScore:Math.max(
                user.highestScore||0,
                score
            ),

            xp:totalXP,

            coins:totalCoins,

            level:Math.floor(totalXP/100)+1,

            accuracy:percentage,

            badges:badge,

            quizzesPlayed:(user.quizzesPlayed||0)+1

        });

    }
        await addDoc(

        collection(db,"quizHistory"),

        {

            uid:currentUser.uid,

            category,

            score,

            percentage,

            correct,

            wrong,

            unanswered,

            xp,

            coins,

            badge,

            grade,

            timeTaken,

            submittedAt:serverTimestamp()

        }

    );

    window.location.href="result.html";

}
submitBtn.onclick=()=>{

    if(confirm("Submit Quiz?")){

        submitQuiz();

    }

};