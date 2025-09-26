const randomNumber  = parseInt(Math.random()*100 +1)
const submit = document.querySelector("#subt")
const userInput = document.querySelector("#guessField")
const guessSlot = document.querySelector(".guesses")
const remaining = document.querySelector(".lastResult")
const lowOrHi = document.querySelector(".lowOrHi")
const startOver = document.querySelector(".resultParas")


const p = document.createElement('p')

let prev = [];

let numGuess = 1;
let playGame = true;

if (playGame) {
    submit.addEventListener('click' , function (e) {
        e.preventDefault()
        const guess =parseInt(userInput.value)
        console.log(guess);
        
        validateGuess(guess)
    })
}




/*
this valudateGuess method is going to write alot of time 
for usesr varification , for checking mail is written correct or not 
*/

function validateGuess(guess) {
    if (isNaN(guess)) {
        alert("enter a valid number")
    } else if(guess<1){
        alert("enter a valid number")
    } else if(guess>100){
        alert("enter a valid number")
    } else {
        prev.push(guess)
        if (numGuess === 11) {
            displayGuess(guess)
            displayMessage(`Game Over : Random number was ${randomNumber}`)
            endGame()
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess) {
    // isme hum check karenge ki value equal higher ya lower hai 
    if (guess===randomNumber) {
        displayMessage(`You guessed it right`)
        endGame()
    }else if(guess< randomNumber){
        displayMessage(`number is Too low`)
    }else if(guess> randomNumber){
        displayMessage(`number is Too high`)
    }
}

function displayGuess(guess) {
    userInput.value = ''
    guessSlot.innerHTML += `${guess} ,`
    numGuess++;
    remaining.innerHTML = `${11- numGuess}`
}

// this method interect with guess 
function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}
function endGame(guess) {
    userInput.value ='';
    userInput.setAttribute('disabled' ,'');
    p.classList.add('button');
    p.innerHTML = <h2 id="newGame">Star a New Game</h2>;
    startOver.appendChild(p);
    playGame = false;
    newGame();
}

function newGame(guess) {
    
}

