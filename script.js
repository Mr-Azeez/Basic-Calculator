const inputValue = document.getElementById("input-value");
const numberButtons = document.querySelectorAll(".number");
const opBtns = document.querySelectorAll(".operators");
const clearBtn = document.querySelector(".clear-btn");
const equalsBtn = document.querySelector(".equals-to");

let firstNum = null;
let secondNum = null;
let operator = null;
let result = null;
let stillTyping = false;

function add(num1, num2) {
  return num1 + num2;
}
function subtract(num1, num2) {
  return num1 - num2;
}
function multiplication(num1, num2) {
  return num1 * num2;
}
function division(num1, num2) {
  return num1 / num2;
}

function operate(num1, num2, operator) {
  return operator(num1, num2);
}

const operatorObj = {
  "+": add,
  "-": subtract,
  "*": multiplication,
  "/": division,
};

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!stillTyping) {
      inputValue.value = button.textContent;
      stillTyping = true;
    } else {
      inputValue.value += button.textContent;
    }
  });
});

opBtns.forEach((button) => {
  button.addEventListener("click", () => {
    let currValue = parseInt(inputValue.value);
    if (firstNum !== null && operator && stillTyping) {
      result = operate(firstNum, currValue, operator);
      firstNum = result;
      inputValue.value = result;
    } else {
      firstNum = currValue;
    }
    operator = operatorObj[button.textContent];
    stillTyping = false;
  });
});

equalsBtn.addEventListener("click", () => {
  secondNum = parseInt(inputValue.value);
  if (firstNum !== null && operator && stillTyping) {
    result = operate(firstNum, secondNum, operator);
    inputValue.value = result;
  }
  firstNum = null;
  operator = null;
  stillTyping = false;
});

clearBtn.addEventListener("click", () => {
  inputValue.value = "";
  firstNum = null;
  secondNum = null;
  operator = null;
  result = null
  stillTyping = false;
});
