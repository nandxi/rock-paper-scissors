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