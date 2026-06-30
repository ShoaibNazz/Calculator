let display = document.querySelector("#dis");

// Display Function

function appendValue(value) {
    display.value += value;
}

function powerValue(value) {
    display.value *= value;
}

// calculate function

function calculate() {
    try {
        display.value = eval(display.value)

    } catch {
        display.value = "Error"
    }
}

// Clear function

function clearDisplay() {
    display.value = ""
}

// Last delete

function deleteLast() {
    display.value = display.value.slice(0, -1)
}