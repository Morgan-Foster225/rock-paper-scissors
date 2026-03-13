// gets the form from the html
const form = document.getElementById("form");

// gets the dropdown menu
const options = document.getElementById("options");

// array containing possible choices
const choices = ["rock", "paper", "scissors"];

// function that randomly selects the computer choice
const computerChoice = () => {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
};

// function that determines who wins
const getWinner = (user, computer) => {

  if (user === computer) {
    return "It's a tie!";
  }

  if (
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ) {
    return "User WINS!!";
  } else {
    return "Computer WINS!!";
  }
};

// event listener when form is submitted
form.addEventListener("submit", (event) => {

  event.preventDefault();

  const userChoice = options.value;

  const computer = computerChoice();

  const winner = getWinner(userChoice, computer);

  console.log("User Choice:", userChoice);
  console.log("Computer Choice:", computer);
  console.log("Winner:", winner);

});
