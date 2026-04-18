const display = document.getElementById("display");

// Append value to input
function append(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result using math.js
function calculate() {
    try {
        let expression = display.value;

        // Replace common symbols if needed
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/');

        // Evaluate using math.js
        const result = math.evaluate(expression);

        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}