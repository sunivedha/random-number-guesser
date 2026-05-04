let min = 1;
let max = 100;
let random = Math.floor(Math.random() * (max - min + 1)) + min;

let attempt = 0;

document.getElementById("submit").onclick = function () {
    let guess = Number(document.getElementById("guess").value);

    if (guess === "") {
        document.getElementById("status").textContent = "Enter a number!";
        return;
    }

    attempt++;

    if (guess > random) {
        document.getElementById("status").textContent = "Your guess is high";
    } 
    else if (guess < random) {
        document.getElementById("status").textContent = "Your guess is low";
    } 
    else {
        document.getElementById("status").textContent = `Correct! You took ${attempt} attempts`;
    }
};