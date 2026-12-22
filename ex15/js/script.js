"use strict";

const expressionOutput = document.querySelector("#phep-tinh");
const resultOutput = document.querySelector("#ket-qua");
const messageOutput = document.querySelector("#thong-bao");
const keypad = document.querySelector(".ban-phim");
let expression = "";
let hasResult = false;

function showExpression() {
  expressionOutput.textContent = expression.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−");
}

function appendValue(value) {
  if (hasResult && /[0-9.(]/.test(value)) {
    expression = "";
    resultOutput.textContent = "0";
  }

  hasResult = false;
  messageOutput.textContent = "";
  expression += value;
  showExpression();
}

function tokenize(source) {
  const normalized = source.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-");
  const tokens = normalized.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/%]/g);
  if (!tokens || tokens.join("") !== normalized.replace(/\s+/g, "")) {
    throw new Error("Biểu thức không hợp lệ.");
  }

  return tokens;
}

function evaluateExpression(source) {
  const tokens = tokenize(source);
  let position = 0;

  function parsePrimary() {
    const token = tokens[position];

    if (token === "+" || token === "-") {
      position += 1;
      const value = parsePrimary();
      return token === "-" ? -value : value;
    }

    if (token === "(") {
      position += 1;
      const value = parseAddition();
      if (tokens[position] !== ")") {
        throw new Error("Thiếu dấu đóng ngoặc.");
      }
      position += 1;
      return value;
    }

    if (/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token || "")) {
      position += 1;
      return Number(token);
    }

    throw new Error("Biểu thức không hợp lệ.");
  }

  function parseMultiplication() {
    let value = parsePrimary();
    while (tokens[position] === "*" || tokens[position] === "/" || tokens[position] === "%") {
      const operator = tokens[position];
      position += 1;
      const right = parsePrimary();
      if ((operator === "/" || operator === "%") && right === 0) {
        throw new Error("Không thể chia cho 0.");
      }
      if (operator === "*") {
        value *= right;
      } else if (operator === "/") {
        value /= right;
      } else {
        value %= right;
      }
    }
    return value;
  }

  function parseAddition() {
    let value = parseMultiplication();
    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position];
      position += 1;
      const right = parseMultiplication();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }

  const result = parseAddition();
  if (position !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Biểu thức không hợp lệ.");
  }

  return Number(result.toPrecision(12));
}

function calculate() {
  if (!expression.trim()) {
    messageOutput.textContent = "Vui lòng nhập phép tính.";
    return;
  }

  try {
    const result = evaluateExpression(expression);
    expression = String(result);
    resultOutput.textContent = expression;
    hasResult = true;
    showExpression();
    messageOutput.textContent = "";
  } catch (error) {
    messageOutput.textContent = error.message;
  }
}

function clearCalculator() {
  expression = "";
  hasResult = false;
  expressionOutput.textContent = "";
  resultOutput.textContent = "0";
  messageOutput.textContent = "";
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  if (button.dataset.action === "clear") {
    clearCalculator();
  } else if (button.dataset.action === "equals") {
    calculate();
  } else {
    appendValue(button.dataset.value);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.]$/.test(event.key) || /^[()+\-*/%]$/.test(event.key)) {
    event.preventDefault();
    appendValue(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  } else if (event.key === "Escape") {
    clearCalculator();
  } else if (event.key === "Backspace") {
    expression = expression.slice(0, -1);
    hasResult = false;
    messageOutput.textContent = "";
    showExpression();
  }
});
