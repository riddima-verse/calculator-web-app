
// Get display elements
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

// Calculator variables
let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

// Update calculator display
function updateDisplay() {
    currentDisplay.textContent = current;

    const symbols = {
        "/": "÷",
        "*": "×",
        "-": "−",
        "+": "+"
    };

    previousDisplay.textContent = operator
        ? previous + " " + symbols[operator]
        : "";
}

// Enter numbers
function enterNumber(number) {
    if (current === "Error" || shouldReset) {
        current = number;
        shouldReset = false;
    } else {
        current = current === "0"
            ? number
            : current + number;
    }

    updateDisplay();
}

// Choose mathematical operator
function chooseOperator(op) {
    if (current === "Error") return;

    if (operator && !shouldReset) {
        calculate();
    }

    previous = current;
    operator = op;
    shouldReset = true;

    updateDisplay();
}

// Perform calculation
function calculate() {
    if (!operator || current === "Error") return;

    const a = Number(previous);
    const b = Number(current);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                current = "Error";
                previous = "";
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }

            result = a / b;
            break;
    }

    current = String(Number(result.toPrecision(10)));
    previous = "";
    operator = null;
    shouldReset = true;

    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    current = "0";
    previous = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}

// Add decimal point
function addDecimal() {
    if (current === "Error" || shouldReset) {
        current = "0.";
        shouldReset = false;
    } else if (!current.includes(".")) {
        current += ".";
    }

    updateDisplay();
}

// Change positive to negative
function changeSign() {
    if (current === "Error" || current === "0") return;

    current = String(Number(current) * -1);

    updateDisplay();
}

// Percentage
function percentage() {
    if (current === "Error") return;

    current = String(Number(current) / 100);

    updateDisplay();
}

// Backspace
function backspace() {
    if (current === "Error" || shouldReset) {
        current = "0";
        shouldReset = false;
    } else {
        current = current.length > 1
            ? current.slice(0, -1)
            : "0";

        if (current === "-") current = "0";
    }

    updateDisplay();
}

// Handle button clicks
document.querySelector(".buttons").addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        enterNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {

        case "clear":
            clearCalculator();
            break;

        case "equals":
            calculate();
            break;

        case "decimal":
            addDecimal();
            break;

        case "sign":
            changeSign();
            break;

        case "percent":
            percentage();
            break;

        case "backspace":
            backspace();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        enterNumber(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === ".") {
        addDecimal();
    }

    else if (key === "Backspace") {
        backspace();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

    else if (key === "%") {
        percentage();
    }
});

// Initialize display
updateDisplay();
