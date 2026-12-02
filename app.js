
// Calculator functions

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

// Handle calculator button clicks

document.getElementById("operations").onclick = function (e) {

    const op = e.target.dataset.op;

    // Check whether an operation button was clicked
    if (!op) {
        return;
    }

    // Get input values
    const firstInput = document.getElementById("a").value;
    const secondInput = document.getElementById("b").value;

    const result = document.getElementById("result");

    // Check for blank inputs
    if (firstInput.trim() === "" || secondInput.trim() === "") {
        result.textContent = "Please enter both numbers.";
        return;
    }

    // Convert inputs into numbers
    const a = Number(firstInput);
    const b = Number(secondInput);

    // Check for invalid numbers
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        result.textContent = "Please enter valid numbers.";
        return;
    }

    let answer;

    // Perform selected operation
    switch (op) {

        case "+":
            answer = add(a, b);
            break;

        case "-":
            answer = subtract(a, b);
            break;

        case "*":
            answer = multiply(a, b);
            break;

        case "/":
            if (b === 0) {
                result.textContent = "Cannot divide by zero.";
                return;
            }
            answer = divide(a, b);
            break;

        default:
            result.textContent = "Invalid operation.";
            return;
    }

    // Display final result
    result.textContent = "Result: " + answer;
};
