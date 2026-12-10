/* SIMPLE CALCULATOR
   Created by Ephrem Haftay
*/

// Get HTML elements
const display = document.getElementById("display");

const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");

const clearButton = document.getElementById("clear");
const deleteButton = document.getElementById("delete");
const equalButton = document.getElementById("equal");

// Calculator variables
let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;


// UPDATE DISPLAY
function updateDisplay() {
    display.value = currentInput;
}


// NUMBER BUTTONS
numberButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const number = button.dataset.number;

        if (waitingForSecondNumber) {
            currentInput = number === "." ? "0." : number;
            waitingForSecondNumber = false;
            updateDisplay();
            return;
        }

        if (number === "." && currentInput.includes(".")) {
            return;
        }

        if (number === ".") {
            currentInput += ".";
        } else if (currentInput === "0") {
            currentInput = number;
        } else {
            currentInput += number;
        }

        updateDisplay();

    });

});


// OPERATOR BUTTONS
operatorButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (operator !== null && !waitingForSecondNumber) {
            calculateResult();
        }

        firstNumber = Number(currentInput);
        operator = button.dataset.operator;

        waitingForSecondNumber = true;

    });

});


// CALCULATE RESULT
function calculateResult() {

    if (operator === null || waitingForSecondNumber) {
        return;
    }

    const secondNumber = Number(currentInput);
    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Cannot divide by zero";
                display.value = currentInput;

                firstNumber = null;
                operator = null;
                waitingForSecondNumber = true;

                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;

        default:
            return;

    }

    currentInput = String(Number(result.toFixed(10)));

    firstNumber = null;
    operator = null;

    waitingForSecondNumber = true;

    updateDisplay();

}


// EQUAL BUTTON
equalButton.addEventListener("click", function () {
    calculateResult();
});


// CLEAR BUTTON
clearButton.addEventListener("click", function () {

    currentInput = "0";
    firstNumber = null;
    operator = null;

    waitingForSecondNumber = false;

    updateDisplay();

});


// DELETE BUTTON
deleteButton.addEventListener("click", function () {

    if (waitingForSecondNumber) {
        return;
    }

    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }

    updateDisplay();

});


// INITIAL DISPLAY
updateDisplay();