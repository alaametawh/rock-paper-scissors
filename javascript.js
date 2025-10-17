function getComputerChoice() {
    const Choices = ["rock","paper","scissors"]
    let computerChoice = Choices[Math.floor(Math.random() * Choices.length)]
    return computerChoice
}
function playRound(humanSelection,computerSelection) {
    if (humanSelection == computerSelection) {result.textContent = "DRAW"}
    else if ((humanSelection == "rock" && computerSelection == "scissors") ||
            (humanSelection == "paper" && computerSelection == "rock") ||
            (humanSelection == "scissors" && computerSelection == "paper")){result.textContent = "YOU WIN"; playerScore++}
    else{result.textContent = "YOU LOSE"; computerScore++}
    checkWinner()
    player.textContent = playerScore
    computer.textContent = computerScore
}
function checkWinner(){
    if (playerScore === 5 && computerScore < 5) {
        winner.textContent = "PLAYER WON!"
        lastWinner.textContent = "PLAYER"
        playerScore = 0;
        computerScore = 0;
    }
    else if (computerScore === 5 && playerScore < 5) {
        winner.textContent = "Computer WON!"
        lastWinner.textContent = "COMPUTER"
        playerScore = 0;
        computerScore = 0;
    }
    else {
        winner.textContent = 5 - (Math.max(playerScore,computerScore))
    }

}
let playerScore = 0
let computerScore = 0
const rock = document.querySelector("#Rock")
const paper = document.querySelector("#Paper")
const scissors = document.querySelector("#Scissors")
const result = document.querySelector("#result")
const winner = document.querySelector("#winner")
const player = document.querySelector("#player")
const computer = document.querySelector("#computer")
const lastWinner = document.querySelector("#lastwinner")

rock.addEventListener("click",() => playRound("rock",getComputerChoice()));
paper.addEventListener("click",() => playRound("paper",getComputerChoice()));
scissors.addEventListener("click",() => playRound("scissors",getComputerChoice()));
console.log(getComputerChoice())