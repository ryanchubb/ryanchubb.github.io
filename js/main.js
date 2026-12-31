console.log("portfolio initialized");
//variables
const regenerateButton = document.getElementById("regenerate-btn");
const bonsaiCanvas = document.getElementById("bonsai-canvas");
const visualCaption = document.querySelector(".visual-caption span");
//bonsai state
let generationCount = Number(localStorage.getItem("generationCount")) || 1;
let currentSeed = Number(localStorage.getItem("bonsaiSeed")) || generateSeed();
localStorage.setItem("bonsaiSeed", currentSeed);

function regenerateBonsai() {
    generationCount++;
    const formattedCount = String(generationCount).padStart(2, "0");
    visualCaption.textContent = 
     `Fig. ${formattedCount} / Digital bonsai`

}

//event listeners
regenerateButton.addEventListener("click" , regenerateBonsai);

//generate bonsaai seed 
function generateSeed() {
    return Math.floor(Math.random() * 90000) + 10000;
}
