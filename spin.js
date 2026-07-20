const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const resultBox = document.getElementById("resultBox");
const rewardText = document.getElementById("rewardText");
const collectBtn = document.getElementById("collectBtn");

const rewards = [
    "🪙 50 Coins",
    "🪙 100 Coins",
    "⭐ 150 XP",
    "💎 5 Gems",
    "🎁 Mystery Box",
    "🏅 Rare Badge",
    "🔥 Double XP",
    "👑 JACKPOT"
];

let spinning = false;
let currentRotation = 0;
let selectedReward = "";

spinBtn.addEventListener("click", spinWheel);

function spinWheel() {

    if (spinning) return;

    spinning = true;
    spinBtn.disabled = true;
    resultBox.style.display = "none";

    const randomIndex = Math.floor(Math.random() * rewards.length);

    selectedReward = rewards[randomIndex];

    const slice = 360 / rewards.length;

    const stopAngle = 360 - (randomIndex * slice + slice / 2);

    currentRotation += 360 * 8 + stopAngle;

    wheel.style.transition = "transform 6s cubic-bezier(.17,.67,.21,1)";
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {

        rewardText.innerHTML = selectedReward;

        resultBox.style.display = "block";

        spinning = false;

        spinBtn.disabled = false;

    }, 6000);

}

collectBtn.addEventListener("click", () => {

    alert("Reward Collected: " + selectedReward);

    resultBox.style.display = "none";

});