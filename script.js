// Get the input display element from our HTML so we can change its value
const display = document.getElementById('display');

// Function to add a number or operation symbol to the display screen
function appendValue(value) {
    display.value = display.value + value;
}

// Function to clear everything on the display 
function clearDisplay() {
    display.value = '';
}

// Function to delete the last typed character
function deleteLast() {
    // slice(0, -1) takes everything from start to the second-to-last character
    display.value = display.value.slice(0, -1);
}

// Function to calculate the math equation
function calculateResult() {
    try {
        // eval() quickly evaluates a string as JavaScript code (e.g. "5+5" becomes 10)
        // (Note: While great for beginners learning calculators, 'eval' shouldn't be used
        // in big, strict security apps. For this, it is perfect!)
        let result = eval(display.value);
        
        // Sometimes math gets us Infinity (like 5 / 0) or weird results
        if (result === Infinity || isNaN(result)) {
            display.value = "Error";
            return;
        }

        // To avoid floating-point errors like 0.1 + 0.2 = 0.30000000000000004
        // We round it cleanly out to 8 decimal points max.
        let roundedResult = Math.round(result * 100000000) / 100000000;
        
        // Show result on our screen
        display.value = roundedResult;
    } catch (error) {
        // If the user typed an invalid math equation like "5++5", catch the error safely
        display.value = 'Error';
    }
}
