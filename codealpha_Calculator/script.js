// Append value to display
function appendValue(value) {
    const display = document.getElementById("display");
    display.value += value;
}

// Clear display
function clearDisplay() {
    document.getElementById("display").value = "";
}

// Calculate result
function calculate() {
    const display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", (e) => {
    const key = e.key;
    if (!isNaN(key) || "+-*/.".includes(key)) {
        appendValue(key);
    } else if (key === "Enter") {
        calculate();
    } else if (key === "Backspace") {
        const display = document.getElementById("display");
        display.value = display.value.slice(0, -1);
    } else if (key === "Escape") {
          clearDisplay();
    }
});