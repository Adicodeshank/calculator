// Variable to store display expression
let displayExpression = '0';
let currentNumber = '';
let previousNumber = '';
let operator = null;

// Get display element
const display = document.getElementById('display');

// Function to update display
function updateDisplay() {
    display.innerText = displayExpression;
}

// Function to append number to display
function appendNumber(number) {
    // If display shows only 0, replace it
    if (displayExpression === '0') {
        displayExpression = number;
        currentNumber = number;
    } else {
        // Check if last character is an operator
        const lastChar = displayExpression[displayExpression.length - 1];
        if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/' || lastChar === '%') {
            // Start new number after operator
            displayExpression += number;
            currentNumber = number;
        } else {
            // Check for decimal point
            if (number === '.') {
                // Check if current number already has decimal
                if (currentNumber.includes('.')) {
                    return;
                }
            }
            // Continue building current number
            displayExpression += number;
            currentNumber += number;
        }
    }
    updateDisplay();
}

// Function to append operator
function appendOperator(nextOperator) {
    // Get last character
    const lastChar = displayExpression[displayExpression.length - 1];
    
    // If last character is already an operator, replace it
    if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/' || lastChar === '%') {
        displayExpression = displayExpression.slice(0, -1) + nextOperator;
    } else {
        // Add operator to expression
        displayExpression += nextOperator;
    }
    
    // Reset current number
    currentNumber = '';
    operator = nextOperator;
    updateDisplay();
}

// Function to perform calculation
function performCalculation(expression) {
    // Split expression into numbers and operators
    let numbers = [];
    let operators = [];
    let tempNumber = '';
    
    // Loop through expression to extract numbers and operators
    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];
        
        // Check if character is operator
        if (char === '+' || char === '-' || char === '*' || char === '/' || char === '%') {
            // Check if it's a negative number at start or after operator
            if (char === '-' && (i === 0 || expression[i-1] === '+' || expression[i-1] === '-' || expression[i-1] === '*' || expression[i-1] === '/' || expression[i-1] === '%')) {
                tempNumber += char;
            } else {
                if (tempNumber !== '') {
                    numbers.push(parseFloat(tempNumber));
                    tempNumber = '';
                }
                operators.push(char);
            }
        } else {
            tempNumber += char;
        }
    }
    
    // Push last number
    if (tempNumber !== '') {
        numbers.push(parseFloat(tempNumber));
    }
    
    // First handle *, /, % operators
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === '*' || operators[i] === '/' || operators[i] === '%') {
            let result;
            if (operators[i] === '*') {
                result = numbers[i] * numbers[i + 1];
            } else if (operators[i] === '/') {
                // Check for division by zero
                if (numbers[i + 1] === 0) {
                    return 'Error';
                }
                result = numbers[i] / numbers[i + 1];
            } else if (operators[i] === '%') {
                result = numbers[i] % numbers[i + 1];
            }
            
            // Replace the two numbers with result
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--;
        }
    }
    
    // Then handle + and - operators
    for (let i = 0; i < operators.length; i++) {
        let result;
        if (operators[i] === '+') {
            result = numbers[i] + numbers[i + 1];
        } else if (operators[i] === '-') {
            result = numbers[i] - numbers[i + 1];
        }
        
        // Replace the two numbers with result
        numbers.splice(i, 2, result);
        operators.splice(i, 1);
        i--;
    }
    
    return numbers[0];
}

// Function to calculate result when equals is pressed
function calculateResult() {
    // Check if expression is valid
    const lastChar = displayExpression[displayExpression.length - 1];
    if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/' || lastChar === '%') {
        return;
    }
    
    // Calculate result
    const result = performCalculation(displayExpression);
    
    // Update display with result
    displayExpression = String(result);
    currentNumber = String(result);
    operator = null;
    updateDisplay();
}

// Function to calculate square
function calculateSquare() {
    // Get current number from display
    let numberToSquare;
    
    // If expression contains operators, get the last number
    const lastChar = displayExpression[displayExpression.length - 1];
    if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/' || lastChar === '%') {
        return;
    }
    
    // If current number is empty, use the whole expression
    if (currentNumber === '') {
        numberToSquare = parseFloat(displayExpression);
    } else {
        numberToSquare = parseFloat(currentNumber);
    }
    
    const result = numberToSquare * numberToSquare;
    displayExpression = String(result);
    currentNumber = String(result);
    updateDisplay();
}

// Function to clear display (AC button)
function clearDisplay() {
    displayExpression = '0';
    currentNumber = '';
    previousNumber = '';
    operator = null;
    updateDisplay();
}

// Add keyboard support using event listener
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Check if key is a number
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        calculateResult();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    }
});