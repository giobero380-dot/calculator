const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

const isValidNumber = (text) => text.trim() !== "" && Number(text) >= -1000 && Number(text) <= 1000;

function readNumber(message) {
  let answer = prompt(message);

  while (answer !== null && !isValidNumber(answer)) {
    answer = prompt("ჩაწერე რიცხვი -1000-დან 1000-მდე:");
  }

  if (answer === null) {
    return null;
  }

  return Number(answer);
}

function calculate(a, operator, b) {
  if (operator === "+") {
    return add(a, b);
  }
  if (operator === "-") {
    return subtract(a, b);
  }
  if (operator === "*") {
    return multiply(a, b);
  }
  if (operator === "/") {
    return divide(a, b);
  }
  return null;
}

function formatResult(a, operator, b) {
  if (operator === "/" && b === 0) {
    return "ნულზე გაყოფა არ შეიძლება";
  }

  const result = calculate(a, operator, b);

  if (result === null) {
    return `უცნობი მოქმედება: ${operator}`;
  }

  return `${a} ${operator} ${b} = ${result}`;
}

const firstNumber = readNumber("პირველი რიცხვი:");

if (firstNumber === null) {
  console.log("კალკულატორი დაიხურა");
  alert("კალკულატორი დაიხურა");
} else {
  const rawOperator = prompt("მოქმედება (+, -, *, /):");

  if (rawOperator === null) {
    console.log("კალკულატორი დაიხურა");
    alert("კალკულატორი დაიხურა");
  } else {
    const operator = rawOperator.trim();
    const secondNumber = readNumber("მეორე რიცხვი:");

    if (secondNumber === null) {
      console.log("კალკულატორი დაიხურა");
      alert("კალკულატორი დაიხურა");
    } else {
      const output = formatResult(firstNumber, operator, secondNumber);
      console.log(output);
      alert(output);
    }
  }
}
