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

let humanScore, computerScore = 0;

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

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(`Human Choice: ${humanSelection}`);
console.log(`Computer Choice: ${computerSelection}`);
playRound(humanSelection, computerSelection);