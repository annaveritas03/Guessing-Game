let randomNumber = Math.floor(Math.random() *10) +1;
function checkGuess() {
    let userGuess = Number(document.getElementById("guess").value);
   
    if (userGuess < 1 || userGuess >10 || isNaN(userGuess)) {
      document.getElementById("message").textContent =
        "Enter a number between 1 and 10!"
    }
    else if(userGuess < randomNumber){
        document.getElementById("message").textContent =
        "Too low! Try again."
    }
    else if(userGuess > randomNumber){
        document.getElementById("message").textContent =
        "Too high! Try again."
    }
    else{
        document.getElementById("message").textContent =
        "Correct! You guessed the number!";
    }
}