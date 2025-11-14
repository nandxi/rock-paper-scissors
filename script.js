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

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore = humanScore + 1;
        return "You win! Rock beats scissors";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore = humanScore + 1;
        return "You win! Paper beats Rock";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore = humanScore + 1;
        return "You win! Scissors beat Paper";
    } else if (humanChoice === computerChoice) {
        return "It's a Tie";
    } else {
        computerScore = computerScore + 1;
        return "You lose!";
    }
}

function addToDiv(text) {
    let para = document.createElement("p");
    para.textContent = text;
    resultDiv.appendChild(para);
}

function checkScore(hScore, cScore) {
    if (hScore === 5 || cScore === 5) {
        addToDiv(`Your Score: ${hScore}`);
        addToDiv(`Computer Score: ${cScore}`);
        if (hScore === cScore) {
            addToDiv("It's a Tie.");
        } else if (hScore > cScore) {
            addToDiv("Congrats. You win!");
        } else {
            addToDiv("You lose. Better luck next time.");
        }
    } else {
        return;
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

rock.addEventListener("click", () => {
     addToDiv(playRound("rock", getComputerChoice()));
     checkScore(humanScore, computerScore);
})
paper.addEventListener("click", () => {
    addToDiv(playRound("paper", getComputerChoice()));
    checkScore(humanScore, computerScore);
})
scissors.addEventListener("click", () => {
    addToDiv(playRound("scissors", getComputerChoice()));
    checkScore(humanScore, computerScore);
})

let resultDiv = document.createElement("div");
document.body.appendChild(resultDiv);
