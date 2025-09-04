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

let currentInput = ""; 

function updateDisplay() {
  const display = document.getElementById("display");
  display.value = currentInput;
}

function handleDigitClick(digit) {
  currentInput += digit; 
  updateDisplay();       

if (digit === "clear") {
  currentInput = "";
  updateDisplay();
  return;
}
}

document.querySelectorAll(".digit").forEach(button => {
  button.addEventListener("click", () => {
    handleDigitClick(button.textContent);
  });
});
