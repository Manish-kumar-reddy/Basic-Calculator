let equation = "";
let result = "";

const equationEl = document.getElementById("equation");
const displayEl = document.getElementById("display");

function updateDisplay() {
  equationEl.textContent = equation;
  displayEl.textContent = result || "0";
}

function press(value) {
  if (value === "C") {
    equation = "";
    result = "";
    updateDisplay();
    return;
  }

  if (value === "=") {
    calculate();
    return;
  }

  if (result !== "") {
    equation = result;
    result = "";
  }

  equation += value;
  updateDisplay();
}

function calculate() {
  if (!equation) return;

  try {
    if (!/^[0-9+\-*/. ]+$/.test(equation)) {
      throw new Error();
    }

    const answer = Function('"use strict"; return (' + equation + ')')();

    if (!Number.isFinite(answer)) {
      throw new Error();
    }

    result = Number.isInteger(answer)
      ? String(answer)
      : String(Number(answer.toFixed(10)));

    equationEl.textContent = equation;
    displayEl.textContent = result;
  } catch {
    result = "Error";
    displayEl.textContent = "Error";
  }
}

updateDisplay();
