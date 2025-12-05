const calculatorScreen = document.getElementById('calculator-screen');
const keys = document.querySelector('.calculator-keys');

let currentInput = '0';
let previousInput = '';
let operator = null;

function updateScreen() {
    calculatorScreen.value = currentInput;
}

keys.addEventListener('click', event => {
    if (!event.target.matches('button')) return;

    const value = event.target.value;

    if (["+", "-", "*", "/"].includes(value)) {
        handleOperator(value);
    } else if (value === "=") {
        calculate();
    } else if (value === "all-clear") {
        clearAll();
    } else if (value === ".") {
        inputDecimal();
    } else {
        inputNumber(value);
    }

    updateScreen();
});

function handleOperator(nextOperator) {
    if (operator && previousInput !== '') {
        calculate();
    }

    previousInput = currentInput;
    operator = nextOperator;
    currentInput = '0';
}

function calculate() {
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    let result;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = prev / current; break;
        default: return;
    }

    currentInput = String(result);
    operator = null;
    previousInput = '';
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
}

function inputNumber(number) {
    currentInput = currentInput === '0' ? number : currentInput + number;
}

function inputDecimal() {
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
}
