let random = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 10;
let bestScore = localStorage.getItem('bestScore') || Infinity;

// Update best score display on load
if (bestScore !== Infinity) {
    document.getElementById("bestScore").innerText = bestScore;
}

function checkGuess() {
    const input = document.getElementById("guessInput");
    const hint = document.getElementById("hintText");
    const historyList = document.getElementById("historyList");
    let guess = Number(input.value);

    // Validation
    if (input.value === "" || guess < 1 || guess > 100) {
        hint.innerHTML = "❌ Invalid! Enter 1-100";
        return;
    }

    attempts++;
    document.getElementById("attempts").innerText = attempts;
    document.getElementById("remaining").innerText = maxAttempts - attempts;

    // Add to history
    const historyItem = document.createElement("span");
    historyItem.innerText = guess;
    historyList.appendChild(historyItem);

    if (guess === random) {
        showPopup(true);
    } else if (attempts >= maxAttempts) {
        showPopup(false);
    } else {
        hint.innerHTML = guess < random ? "📉 Too Low! Try again." : "📈 Too High! Try again.";
    }

    input.value = "";
    input.focus();
}

function showPopup(isWin) {
    const overlay = document.getElementById("overlay");
    const title = document.getElementById("popupTitle");
    const msg = document.getElementById("popupMessage");
    const icon = document.getElementById("popupIcon");
    
    overlay.style.display = "flex";
    
    if (isWin) {
        icon.innerText = "🎉";
        title.innerText = "Victory!";
        msg.innerText = `You found ${random} in ${attempts} attempts.`;
        
        if (attempts < bestScore) {
            bestScore = attempts;
            localStorage.setItem('bestScore', bestScore);
            document.getElementById("bestScore").innerText = bestScore;
        }
    } else {
        icon.innerText = "😢";
        title.innerText = "Game Over";
        msg.innerText = `The secret number was ${random}.`;
    }
}

function resetGame() {
    random = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById("attempts").innerText = "0";
    document.getElementById("remaining").innerText = "10";
    document.getElementById("hintText").innerHTML = "💡 Enter a number to start!";
    document.getElementById("historyList").innerHTML = "";
    document.getElementById("overlay").style.display = "none";
    document.getElementById("guessInput").value = "";
}

// Allow "Enter" key to submit guess
document.getElementById("guessInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkGuess();
});