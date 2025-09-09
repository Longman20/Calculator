a = '';
operator = '';
b = '';

function add(a, b) {
  return a + b;
};
console.log(add(2, 3)); 

function subtract(a, b) {
  return a - b;
};
console.log(subtract(5, 2));

function multiply(a, b) {
  return a * b;
};
console.log(multiply(3, 4));

function division(a, b){
    return a / b;
};
console.log(division(10, 2));
 
function operate(a, b, operator) {
    switch (operator) {
        case '+':
            return add(a, b);   
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return division(a, b);
        default:
            return "Invalid operator";
    };
}

function tokenize(expression) {
  const tokens = [];
  let currentNumber = "";
   let lastCharWasOperator = true;

  for (let i = 0; i < expression.length; i++) {
    const char = expression[i];
    if (char === " ") continue;

    if ("0123456789.".includes(char)) {
      currentNumber += char;
      lastCharWasOperator = false;
    } else if ("+-*/".includes(char)) {
      if (char === '-' && lastCharWasOperator) {
        currentNumber += char;
        continue;
      }
      if (currentNumber !== "") {
        tokens.push(currentNumber);
        currentNumber = "";
      }
      tokens.push(char);
      lastCharWasOperator = true;
    } else {
      return ["Error: Invalid character"];
    }
  }

  if (currentNumber !== "") {
    tokens.push(currentNumber);
  }

  return tokens;
}

function processMultiplicationAndDivision(tokens) {
  const result = [];
  let i = 0;

  while (i < tokens.length) {
    const token = tokens[i];

    if (token === "*" || token === "/") {
      const left = parseFloat(result.pop());
      const right = parseFloat(tokens[i + 1]);

      if (token === "/" && right === 0) {
        return ["Error: Division by zero"];
      }

      const value = token === "*" ? left * right : left / right;
      result.push(value.toString());
      i += 2;
    } else {
      result.push(token);
      i++;
    }
  }

  return result;
}

function processAdditionAndSubtraction(tokens) {
  let result = parseFloat(tokens[0]);

  for (let i = 1; i < tokens.length; i += 2) {
    const operator = tokens[i];
    const nextNumber = parseFloat(tokens[i + 1]);

    if (operator === "+") {
      result += nextNumber;
    } else if (operator === "-") {
      result -= nextNumber;
    } else {
      return "Error: Invalid operator";
    }
  }

  return result;
}

function evaluate(expression) {
  const tokens = tokenize(expression);
  if (tokens.length === 1 && tokens[0].startsWith("Error")) {
    return tokens[0];
  }

  const afterMD = processMultiplicationAndDivision(tokens);
  if (afterMD.length === 1 && afterMD[0].startsWith("Error")) {
    return afterMD[0];
  }

  const finalResult = processAdditionAndSubtraction(afterMD);
  return finalResult;
}

let currentInput = ""; 

function updateDisplay() {
  const display = document.getElementById("display");
  display.value = currentInput;
}

function handleDigitClick(digit) {
      
if (digit === ".") {
    const lastNumber = currentInput.split(/[\+\-\*\/]/).pop();
    if (lastNumber.includes(".")) {
      return; 
    }
  }
if (digit === "clear") {
  currentInput = "";
  updateDisplay();
  return;
}
 if (digit === "=") {
    const result = evaluate(currentInput);
    currentInput = result.toString();
    updateDisplay();
    return;
  }
if(digit === "⌫") {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
    return;
  }
    if ("0123456789.+-*/".includes(digit)) {
    currentInput += digit;
    updateDisplay();
  } 
}
  
  
document.querySelectorAll(".digit").forEach(button => {
  button.addEventListener("click", () => {
    handleDigitClick(button.textContent);
  });
});

console.log("Tokens:", tokenize(currentInput));
