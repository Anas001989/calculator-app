const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = '';
let operator = '';
let previewsValue = '';

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (btn.id === 'clear') {
      currentInput = '';
      previewsValue = '';
      operator = ''
      display.value = '0';
      return;
    }

    if (btn.id === "equals") {
      if(!previewsValue || !operator) return;
      const result = calculate(Number(previewsValue), Number(currentInput), operator);
      display.value = result;
      currentInput = result;
      previewsValue = '';
      operator = '';
      return;
    }

    if (btn.classList.contains('op')) {
      operator = value;
      previewsValue = currentInput;
      currentInput = '';
      return;
    }

    currentInput += value;
    display.value = currentInput;
  });
});

function calculate(a, b, op) {
  switch(op){
    case '+' : return a + b;
    case '-' : return a - b;
    case '*' : return a * b;
    case '/' : return b !== 0 ? a / b: 'Error';
  }
}
