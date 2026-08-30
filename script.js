function getComputerChoice(){
    // get random number from 0 to 2
    let n = Math.floor(Math.random() * 3);
    if (n == 0) return "rock";
    else if (n == 1) return "paper";
    return "scissors";
}
let computerScore = 0;
let humanScore = 0;

const btns = document.querySelectorAll('.btn');
const res = document.querySelector('#result');
const pscore = document.querySelector('#p-score');
const cscore = document.querySelector('#c-score');
const choice = document.querySelector('#choice');

function playRound(e){
    // reset result box
    res.textContent = "";

    const btn = e.currentTarget;
    const human = btn.textContent.trim();
    const computer = getComputerChoice();
    
    // human win conditions
    if ((human === "rock" && computer === "scissors") || (human === "paper" && computer === "rock") || (human === "scissors" && computer === "paper")){
        humanScore++;
        console.log(human + " beats " + computer);
    }
    else if ((computer === "rock" && human === "scissors") || (computer === "paper" && human === "rock") || (computer === "scissors" && human === "paper")){
        computerScore++;
        console.log(computer + " beats " + human);
    }
    else console.log("Draw!");

    // display scores and choice in each round
    choice.textContent = "Player chose " + human + " ,Computer chose " + computer;
    pscore.textContent = "Player: " + humanScore;
    cscore.textContent = "Computer: " + computerScore;

    if (humanScore == 5){
        res.textContent = "Player wins!";
        humanScore = 0;
        computerScore = 0;
    }
    if (computerScore == 5){
        res.textContent = "Computer wins!";
        humanScore = 0;
        computerScore = 0;
    }
}

btns.forEach((btn) => {
    btn.addEventListener('click', playRound)
});
/*
function playGame(){
    for (let i = 0; i < 5; i++){
        playRound();
    }
    console.log("Final result: ");
    if (humanScore > computerScore) console.log("You won! Score: " + humanScore + " / 5");
    else if (computerScore > humanScore) console.log("You lost! Score: " + humanScore + " / 5");
    else console.log("Its a draw");
}
*/