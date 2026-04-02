const game = {
    word: "",
    hint: "",
    guessedLetters: [],
    wrongGuesses: 0,
    maxWrong: 6,
    gameOver: false
};

let words = [];

// ==========================
// LOAD JSON DATA
// ==========================
fetch('../data/words.json')
    .then(response => response.json())
    .then(data => {
        words = data;
        startGame();
    })
    .catch(error => {
        console.error("Error loading JSON:", error);
    });

// ==========================
// START GAME
// ==========================
function startGame() {
    const random = words[Math.floor(Math.random() * words.length)];

    game.word = random.word.toLowerCase();
    game.hint = random.hint;
    game.guessedLetters = [];
    game.wrongGuesses = 0;
    game.gameOver = false;

    document.getElementById("hint").textContent = "Hint: " + game.hint;
    document.getElementById("message").textContent = "";
    document.getElementById("hangmanImg").src = "images/hangman0.png";
    document.getElementById("playAgain").style.display = "none";
    document.getElementById("guessBtn").disabled = false;

    updateDisplay();
}

// ==========================
// UPDATE WORD DISPLAY
// ==========================
function updateDisplay() {
    let display = "";

    for (let letter of game.word) {
        if (game.guessedLetters.includes(letter)) {
            display += letter + " ";
        } else {
            display += "_ ";
        }
    }

    document.getElementById("wordDisplay").textContent = display.trim();
}

// ==========================
// HANDLE GUESS
// ==========================
document.getElementById("guessBtn").addEventListener("click", function () {

    if (game.gameOver) return;

    const input = document.getElementById("letterInput");
    let letter = input.value.toLowerCase();

    input.value = "";

    // Validation
    if (!letter.match(/[a-z]/) || letter.length !== 1) {
        document.getElementById("message").textContent = "Enter a valid letter!";
        return;
    }

    if (game.guessedLetters.includes(letter)) {
        document.getElementById("message").textContent = "Already guessed!";
        return;
    }

    game.guessedLetters.push(letter);

    // Correct guess
    if (game.word.includes(letter)) {
        document.getElementById("message").textContent = "Correct!";
        updateDisplay();
        checkWin();
    } 
    // Wrong guess
    else {
        game.wrongGuesses++;
        document.getElementById("message").textContent = "Wrong!";
        updateHangman();
        checkLose();
    }
});

// ==========================
// UPDATE HANGMAN IMAGE
// ==========================
function updateHangman() {
    document.getElementById("hangmanImg").src =
        "images/hangman" + game.wrongGuesses + ".png";
}

// ==========================
// CHECK WIN
// ==========================
function checkWin() {
    let won = true;

    for (let letter of game.word) {
        if (!game.guessedLetters.includes(letter)) {
            won = false;
            break;
        }
    }

    if (won) {
        endGame("You Won!");
    }
}

// ==========================
// CHECK LOSE
// ==========================
function checkLose() {
    if (game.wrongGuesses >= game.maxWrong) {
        endGame("You Lost! Word was: " + game.word);
    }
}

// ==========================
// END GAME
// ==========================
function endGame(message) {
    game.gameOver = true;

    document.getElementById("message").textContent = message;
    document.getElementById("playAgain").style.display = "block";
    document.getElementById("guessBtn").disabled = true;
}

// ==========================
// PLAY AGAIN BUTTON
// ==========================
document.getElementById("playAgain").addEventListener("click", function () {
    startGame();
});

// ==========================
// OPTIONAL: ENTER KEY SUPPORT
// ==========================
document.getElementById("letterInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        document.getElementById("guessBtn").click();
    }
});