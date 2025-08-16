function getComputerChoice() {
    const Choices = ["rock","paper","scissors"]
    let computerChoice = Choices[Math.floor(Math.random() * Choices.length)]
    return computerChoice
}
function getUserChoice() {
    let userChoice = prompt("choose: Rock Paper scissors ")
    return userChoice.toLowerCase()
}
function playRound(humanSelection,computerSelection) {
    if (humanSelection == computerSelection){
        return "draw"
    }
    else if (humanSelection == "rock" && computerSelection == "scissors") {
        return "win"
    }
    else if (humanSelection == "rock" && computerSelection == "paper") {
        return "lose"
    }
    else if (humanSelection == "paper" && computerSelection == "rock") {
        return "win"
    }
    else if (humanSelection == "paper" && computerSelection == "scissors") {
        return "lose"
    }
    else if (humanSelection == "scissors" && computerSelection == "paper") {
        return "win"
    }
    else if (humanSelection == "scissors" && computerSelection == "rock") {
        return "lose"
    }
}
function playGame() {
    let humanScore = 0
    let computerScore = 0
    for (let i = 0; i<5;i++){
        let humanSelection = getUserChoice()
        let computerSelection = getComputerChoice()
        let result = playRound(humanSelection,computerSelection)
        if (result == "draw") {console.log("DRAW")}
        else if (result == "win"){
            console.log(`YOU ${result.toUpperCase()}\n${humanSelection} Beats ${computerSelection}`)
            humanScore += 1
        }
        else if (result == "lose"){
            console.log(`YOU ${result.toUpperCase()}\n${computerSelection} Beats ${humanSelection}`)
            computerScore += 1
        }
    }
    if (humanScore > computerScore) {console.log(`YOU WIN\nYOUR SCORE: ${humanScore}\nCOMPUTER SCORE: ${computerScore}`)}
    else if (computerScore > humanScore) {console.log(`YOU LOSE\nYOUR SCORE: ${humanScore}\nCOMPUTER SCORE: ${computerScore}`)}
    else {console.log(`DRAW\nYOUR SCORE: ${humanScore}\nCOMPUTER SCORE: ${computerScore}`)}
}
playGame()
