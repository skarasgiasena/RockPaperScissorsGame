const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const reset = document.getElementById("reset");
const choices = ['Rock','Paper','Scissors'];
let ps = 0;
let cs = 0;

function playGame(playerChoice){
    let result = '';
    const computerChoice = choices[(Math.floor(Math.random()*3))];

    if(computerChoice===playerChoice){
        result = `It is a tie!`;
    }
    else{
        switch(playerChoice){
            case 'Rock':
                result = (computerChoice === 'Scissors') ? 'You win!' : 'You lose.';
                break;
            case 'Paper':
                result = (computerChoice === 'Rock')  ? 'You win!' : 'You lose.';
                break;
             case 'Scissors':
                result = (computerChoice === 'Paper') ? 'You win!' : 'You lose.';
                break;
        }
    }

    resultDisplay.classList.remove("win",'lose');

    if(result==='You win!'){
        resultDisplay.classList.add("win");
        ps ++;
    }
    else if(result==='You lose.'){
        resultDisplay.classList.add("lose");
        cs ++;
    }

    playerScore.textContent = ps;
    computerScore.textContent = cs;
    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;
}


function ResetDis(){
    ps = 0;
    cs = 0;
    playerScore.textContent = 0;
    computerScore.textContent = 0;
    playerDisplay.textContent = `Player: `;
    computerDisplay.textContent = `Computer: `;
    resultDisplay.textContent = `No result yet! `;
    resultDisplay.classList.remove("win",'lose');
}
