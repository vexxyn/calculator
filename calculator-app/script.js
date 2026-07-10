// Simple calculator implementation
let currentInput = '';
let previousInput = '';
let operator = '';
let resultDisplayed = false;

// Update the expression display
function updateExpression() {
    const expressionDiv = document.querySelector('.expression');
    if (previousInput && operator && currentInput) {
        expressionDiv.textContent = `${previousInput} ${operator} ${currentInput}`;
    } else if (previousInput && operator) {
        expressionDiv.textContent = `${previousInput} ${operator}`;
    } else if (currentInput) {
        expressionDiv.textContent = currentInput;
    } else {
        expressionDiv.textContent = '';
    }
}

function appendToDisplay(value) {
    const display = document.getElementById('display');
    
    // Prevent multiple decimal points in a number
    if (value === '.' && currentInput.includes('.')) {
        return;
    }
    
    // If we just calculated a result and user presses a number, start fresh
    if (resultDisplayed && !isOperator(value)) {
        currentInput = '';
        resultDisplayed = false;
    }
    
    currentInput += value;
    display.value = currentInput;
    updateExpression();
}

function isOperator(value) {
    return ['+', '-', '*', '/'].includes(value);
}

function setOperator(op) {
    if (currentInput === '' && previousInput === '') {
        return;
    }
    
    if (currentInput !== '') {
        calculateResult();
        operator = op;
        previousInput = currentInput;
        currentInput = '';
    } else {
        operator = op;
    }
    
    resultDisplayed = false;
    updateExpression();
}

function calculate() {
    if (currentInput === '' || previousInput === '' || operator === '') {
        return;
    }
    
    calculateResult();
    resultDisplayed = true;
    updateExpression();
}

function calculateResult() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) {
        document.getElementById('display').value = 'Error';
        return;
    }
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                document.getElementById('display').value = 'Error';
                return;
            }
            result = prev / current;
            break;
        default:
            document.getElementById('display').value = 'Error';
            return;
    }
    
    // Handle result display
    if (!isFinite(result)) {
        document.getElementById('display').value = 'Error';
        return;
    }
    
    // Format result to avoid long decimals
    result = parseFloat(result.toFixed(10));
    result = parseFloat(result.toString()); // Remove trailing zeros
    
    document.getElementById('display').value = result;
    currentInput = result.toString();
    previousInput = '';
    operator = '';
    updateExpression();
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operator = '';
    resultDisplayed = false;
    document.getElementById('display').value = '';
    updateExpression();
}

function backspace() {
    if (resultDisplayed) {
        return;
    }
    
    const display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
    currentInput = display.value;
    updateExpression();
}

// Initialize calculator on load
document.addEventListener('DOMContentLoaded', function() {
    clearDisplay();
});