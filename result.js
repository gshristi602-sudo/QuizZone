const result = JSON.parse(localStorage.getItem("quizResult"));

if (!result) {
    window.location.href = "index.html";
}

const score = document.getElementById("score");
const percentage = document.getElementById("percentage");
const grade = document.getElementById("grade");
const correct = document.getElementById("correct");
const wrong = document.getElementById("wrong");
const unanswered = document.getElementById("unanswered");
const xp = document.getElementById("xp");
const coins = document.getElementById("coins");
const badge = document.getElementById("badge");
const time = document.getElementById("time");
const accuracy = document.getElementById("accuracy");
const categoryName = document.getElementById("categoryName");

const playAgain = document.getElementById("playAgain");
const leaderboard = document.getElementById("leaderboard");
const certificate = document.getElementById("certificate");
const dashboard = document.getElementById("dashboard");

score.innerHTML = `${result.score}/${result.totalQuestions}`;

percentage.innerHTML = result.percentage + "%";

grade.innerHTML = "Grade : " + result.grade;

correct.innerHTML = result.correct;

wrong.innerHTML = result.wrong;

unanswered.innerHTML = result.unanswered;

xp.innerHTML = result.xp;

coins.innerHTML = result.coins;

badge.innerHTML = result.badge;

accuracy.innerHTML = result.percentage + "%";

categoryName.innerHTML =
result.category.charAt(0).toUpperCase() +
result.category.slice(1) +
" Quiz";

const minutes = Math.floor(result.timeTaken / 60);

const seconds = result.timeTaken % 60;

time.innerHTML =
`${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

playAgain.onclick = () => {

    window.location.href =
    `instructions.html?category=${result.category}`;

};

leaderboard.onclick = () => {

    window.location.href = "leaderboard.html";

};

dashboard.onclick = () => {

    window.location.href = "dashboard.html";

};

certificate.onclick = () => {

    if(result.percentage >= 60){

        window.location.href = "certificate.html";

    }

    else{

        alert(
            "Score at least 60% to unlock your certificate."
        );

    }

};