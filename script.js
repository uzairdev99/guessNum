// 🎯 1. HTML Elements ko pakdo
let checkBtn = document.getElementById("check-btn");
let guessInput = document.getElementById("guess-input");
let feedbackMsg = document.getElementById("feedback-msg");
let streakScore = document.getElementById("streak-score");
let gameBody = document.getElementById("game-body");
let resetBtn = document.getElementById("reset-btn");

// 🎲 2. Computer ka Secret Number (1 to 20) aur Game State
let secretNumber = Math.floor(Math.random() * 20) + 1;
let streak = 0;

console.log("Secret Number is:", secretNumber); // Sirf test karne ke liye!

checkBtn.addEventListener("click", function(){
    let userGuess = Number(guessInput.value)

    // Validation: Agar dabbi khali ho
if (!userGuess) {
    feedbackMsg.textContent = "🚫 Please enter a number!";
} 
// Scenario 1: Jeet gaya!
else if (userGuess === secretNumber) {
    feedbackMsg.textContent = "🎉 Correct Number! You Win!";
    streak++;
    streakScore.textContent = streak;
    gameBody.className = "bg-emerald-950 text-white min-h-screen flex items-center justify-center p-4 transition-all duration-500";
} 
// Scenario 2: Number bara hai
else if (userGuess > secretNumber) {
    feedbackMsg.textContent = "📈 Too High! Try again.";
} 
// Scenario 3: Number chota hai
else {
    feedbackMsg.textContent = "📉 Too Low! Try again.";
}
})

resetBtn.addEventListener("click", function() {
    // 1. Naya random number
    secretNumber = Math.floor(Math.random() * 20) + 1;
    console.log("New Secret Number is:", secretNumber); // Testing ke liye

    // 2. UI Reset
    feedbackMsg.textContent = "Start guessing...";
    guessInput.value = "";
    gameBody.className = "bg-slate-950 text-white min-h-screen flex items-center justify-center p-4 transition-all duration-500";
});