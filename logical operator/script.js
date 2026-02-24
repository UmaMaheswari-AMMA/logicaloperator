function calculateLogic() {
    // Convert string inputs to actual Booleans
    const a = document.getElementById('boolA').value === "true";
    const b = document.getElementById('boolB').value === "true";
    const operator = document.getElementById('operator').value;
    const resultDiv = document.getElementById('result');

    let finalResult;

    // Switch case to handle each logical operator implementation
    switch (operator) {
        case "AND":
            // Returns true only if both are true
            finalResult = (a && b);
            break;

        case "OR":
            // Returns true if at least one is true
            finalResult = (a || b);
            break;

        case "NOT":
            // Negates the first value (Value B is ignored in this case)
            finalResult = !a;
            break;

        default:
            finalResult = "Unknown Operator";
    }

    resultDiv.innerHTML = `Output: <span style="color:${finalResult ? 'green' : 'red'}">${finalResult}</span>`;
}
