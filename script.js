// alert("hello world");
function startGame() {
    const num = 3;
    const userNum = prompt("Enter a number between 1 to 5");
    if (userNum == num) {
        alert("You win the game");
    } else {
        alert("You lose the game");
    }
}

function gradecalclulate() {
    const marks = prompt("Enter your marks");
    if (marks >= 80) {
        alert("Your Grade is A");
    } else if (marks >= 60) {
        alert("Your Grade is B");
    } else if (marks >= 40) {
        alert("Your Grade is C");
    } else if (marks >= 20) {
        alert("Your Grade is D");
    } else {
        alert("You Are Fail");
    }    
}