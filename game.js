// let humanScore = 0;
// let computerScore = 0;
//functiomn to get the computer choice
function getComputerChoice() {
  const computer = Math.floor(Math.random() * 3) + 1;
  let computerChoice;
  if (computer === 1) {
    computerChoice = "rock";
  } else if (computer === 2) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors"
  }
  return computerChoice;
}

//function to get the user choice
function getHumanChoice() {
  let humanChoice = prompt("Please enter Rock Paper or Scissors: ");
  humanChoice = humanChoice.toLowerCase();
  return humanChoice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  //Function to decide the winner of the playrounds
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log(`It's a tie. You chose ${humanChoice}, computer chose ${computerChoice}`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "scissors" && computerChoice === "paper") ||
      (humanChoice === "paper" && computerChoice === "rock")
    ) {
      console.log(`You won! ${humanChoice} beats ${computerChoice}`);
      humanScore++
    } else {
      console.log(`You Lose! ${computerChoice} beats ${humanChoice}`);
      computerScore++
    }
  }

  for (let i = 0; i < 5; i++) {
    let computerChoice = getComputerChoice()
    let humanChoice = getHumanChoice()
    playRound(humanChoice, computerChoice)
    // let winner = decideWinner(humanChoice, computerChoice)



  }
  console.log(`Score → Human: ${humanScore}, Computer: ${computerScore}`);
}

playGame();





















