

let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];



const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");

const playerChoiceElement = document.getElementById("player-choice");
const computerChoiceElement = document.getElementById("computer-choice");
const resultElement = document.getElementById("result");

const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.getElementById("reset-button");



function getComputerChoice() {

    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}



function getWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}



function playGame(playerChoice) {

    const computerChoice = getComputerChoice();

    const winner = getWinner(playerChoice, computerChoice);

    playerChoiceElement.textContent = "Your choice: " + playerChoice;
    computerChoiceElement.textContent = "Computer's choice: " + computerChoice;

    if (winner === "win") {

        playerScore++;
        resultElement.textContent = "You win! ";

    } else if (winner === "lose") {

        computerScore++;
        resultElement.textContent = "You lose! ";

    } else {

        resultElement.textContent = "It's a draw! ";

    }

    updateScore();
}



function updateScore() {

    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

}



choiceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);

    });

});



function resetGame() {

    playerScore = 0;
    computerScore = 0;

    updateScore();

    playerChoiceElement.textContent = "Your choice: -";
    computerChoiceElement.textContent = "Computer's choice: -";
    resultElement.textContent = "Let's play!";

}

resetButton.addEventListener("click", resetGame);
