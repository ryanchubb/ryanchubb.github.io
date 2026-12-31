console.log("Portfolio initialized ");
//dom elements
const regenerateButton = document.getElementById("regenerate-btn");
const bonsaiCanvas = document.getElementById("bonsai-canvas");
const visualCaption = document.querySelector(".visual-caption span");
//bonsai state
let generationCount =
    Number(localStorage.getItem("generationCount")) || 1;

let currentSeed =
    Number(localStorage.getItem("bonsaiSeed")) || generateSeed();
//generate seed
function generateSeed() {
    return Math.floor(Math.random() * 90000) + 10000;
}
//update caption
function updateCaption() {
    const formattedCount =
        String(generationCount).padStart(2, "0");

    visualCaption.textContent =
        `Fig. ${formattedCount} / Digital bonsai`;
}
//save state
function saveBonsai() {
    localStorage.setItem("bonsaiSeed", currentSeed);
    localStorage.setItem("generationCount", generationCount);
}
//regen bonsai
function regenerateBonsai() {
    generationCount++;
    currentSeed = generateSeed();

    saveBonsai();
    updateCaption();

    console.log("New seed:", currentSeed);
}
//event listners
regenerateButton.addEventListener("click", regenerateBonsai);
//initialization
saveBonsai();
updateCaption();

console.log("Current seed:", currentSeed);