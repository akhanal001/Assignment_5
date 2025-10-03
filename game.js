const buttons = document.querySelectorAll("#Player button.Userchoice");

// images of rock paper scissors and question mark
const MOVES = ["rock", "paper", "scissors"];
const IMG = {
    rock: "img/rock.PNG",
    paper: "img/paper.PNG",
    scissors: "img/scissors.PNG",
    question: "img/question-mark.PNG",
};

const result = document.getElementById("result-text");
const resetBtn = document.getElementById("reset");
let playerThrow = null; // remember player move


const questionimage = document.getElementById("computer-defult");
function getComputerThrow() {
    const i = Math.floor(Math.random() * MOVES.length);
    return MOVES[i];
}

function showComputerChoice(moveId) {
    questionimage.src = IMG[moveId];
}

// check for who win the game and show result
function Winner(player, computer) {
    let check = " ";
    if (player === computer) {
        check = " Tie ";
    } else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        check = "You win";
    } else {
        check = "You lose";
    }
    result.textContent = check;
}

// computer "thinking" animation shuffel through images
function startComputerTurn() {

    let Interval = null;
    let Timeout = null;

    let i = 0;
    Interval = setInterval(() => {
        const temp = MOVES[i % MOVES.length];
        questionimage.src = IMG[temp];
        i++;
    }, 500);

    // stop after 3s
    Timeout = setTimeout(() => {
        clearInterval(Interval);
        Interval = null;

        const computerThrow = getComputerThrow();
        showComputerChoice(computerThrow);
        Winner(playerThrow, computerThrow);
        Timeout = null;
    }, 3000);
}

function remove() {
    buttons.forEach(b => b.classList.remove("selected"));
    playerThrow = null;
    questionimage.src = IMG.question;
    result.textContent = " ";
}

// add event listener to each button to find what player choose
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        remove();
        buttons.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");

        playerThrow = btn.id;
        questionimage.src = IMG.question;
        startComputerTurn();

    });
});

resetBtn.addEventListener('click', () => {
    remove();
});

remove();
