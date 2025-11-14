function getComputerChoice() {
    let intChoice = Math.floor(Math.random() * 3) + 1;

    if (intChoice === 1) {
        return "rock";
    } else if (intChoice === 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("'rock', 'paper' or 'scissors'? ");

    return humanChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats scissors");
            humanScore = humanScore + 1;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats Rock");
            humanScore = humanScore + 1;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beat Paper");
            humanScore = humanScore + 1;
        } else if (humanChoice === computerChoice) {
            console.log("It's a Tie");
        } else {
            console.log("You lose!")
            computerScore = computerScore + 1;
        }
    }
        playRound(getHumanChoice(), getComputerChoice());

        console.log(`Your score: ${humanScore}`);
        console.log(`Computer score: ${computerScore}`);

        if (humanScore > computerScore) {
            console.log("You win!");
        } else if (humanScore == computerScore) {
            console.log("It's a Tie!");
        } else {
            console.log("You lose!");
        }
}

let buttonDiv = document.createElement("div");
let rock = document.createElement("button");
let paper = document.createElement("button");
let scissors = document.createElement("button");

rock.textContent = "Rock";
paper.textContent = "Paper";
scissors.textContent = "Scissors";

buttonDiv.appendChild(rock);
buttonDiv.appendChild(paper);
buttonDiv.appendChild(scissors);

document.body.appendChild(buttonDiv);