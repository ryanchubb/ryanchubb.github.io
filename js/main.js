console.log("portfolio initialized");
//variables
const regenerateButton = document.getElementById("regenerate-btn");
const bonsaiCanvas = document.getElementById("bonsai-canvas");
const visualCaption = document.querySelector(".visual-caption span");
let generationCount = 1;
//end

function regenerateBonsai() {
    generationCount++;
    const formattedCount = String(generationCount).padStart(2, "0");
    visualCaption.textContent = 
     `Fig. ${generationCount} / Digital bonsai`

}

//event listeners
regenerateButton.addEventListener("click" , regenerateBonsai);

