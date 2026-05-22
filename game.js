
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

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  //Function to decide the winner of the playrounds
  function playRound(humanChoice, computerChoice) {
    let result = document.getElementById("result")

    if (humanChoice === computerChoice) {
      result.textContent = `It's a tie. You chose ${humanChoice}, computer chose ${computerChoice}`;
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "scissors" && computerChoice === "paper") ||
      (humanChoice === "paper" && computerChoice === "rock")
    ) {
      result.textContent = `You won! ${humanChoice} beats ${computerChoice}`;
      humanScore++
    } else {
      result.textContent = `You Lose! ${computerChoice} beats ${humanChoice}`;
      computerScore++
    }

    const output = document.getElementById("score");
    output.textContent = `Score → Human: ${humanScore}, Computer: ${computerScore}`

    if (humanScore === 5) {
      result.textContent = "Congratulations You have Won the Game!!.";
      rock.removeEventListener("click", rockHandler);
      paper.removeEventListener("click", paperHandler);
      scissors.removeEventListener("click", scissorsHandler);
    } else if (computerScore === 5) {
      result.textContent = "You lost the game. Computer Won!!";
      rock.removeEventListener("click", rockHandler);
      paper.removeEventListener("click", paperHandler);
      scissors.removeEventListener("click", scissorsHandler);
    }
  }

  const rock = document.querySelector("#rock");
  const paper = document.querySelector("#paper");
  const scissors = document.querySelector("#scissors");

  const rockHandler = () => { playRound("rock", getComputerChoice()) };
  const paperHandler = () => { playRound("paper", getComputerChoice()) };
  const scissorsHandler = () => { playRound("scissors", getComputerChoice()) }

  rock.addEventListener("click", rockHandler);
  paper.addEventListener("click", paperHandler);
  scissors.addEventListener("click", scissorsHandler);

}

playGame();





















