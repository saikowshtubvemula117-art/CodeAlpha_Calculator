const currentEl = document.getElementById('current');
const expressionEl = document.getElementById('expression');

let current = '0';
let previous = '';
let operator = null;
let resetNext = false;

const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function updateDisplay() {
  currentEl.textContent = current;
  expressionEl.textContent = operator ? previous + ' ' + symbols[operator] : '';
}

function inputDigit(d) {
  if (resetNext) { current = '0'; resetNext = false; }
  if (current.length >= 14) return;                 // limit length
  current = current === '0' ? d : current + d;
  updateDisplay();
}

function inputDecimal() {
  if (resetNext) { current = '0'; resetNext = false; }
  if (!current.includes('.')) current += '.';       // no double dots
  updateDisplay();
}

function backspace() {
  if (resetNext) return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
  updateDisplay();
}

function clearAll() {
  current = '0'; previous = ''; operator = null; resetNext = false;
  updateDisplay();
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay();
}

function chooseOperator(op) {
  if (operator && resetNext) {
    operator = op;
    updateDisplay();
    return;
  }
  if (operator) calculate(true);
  if (current === 'Error') return;
  previous = current;
  operator = op;
  resetNext = true;
  updateDisplay();
}

function calculate(isChain = false) {
  if (!operator) return;

  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      if (b === 0) {
        clearAll();
        current = 'Error';
        expressionEl.textContent = 'Cannot divide by 0';
        currentEl.textContent = current;
        resetNext = true;
        return;
      }
      result = a / b;
      break;
  }
  result = parseFloat(result.toFixed(10));

  if (!isChain) {
    expressionEl.textContent = previous + ' ' + symbols[operator] + ' ' + current + ' =';
  }

  current = String(result);
  previous = '';
  operator = null;
  resetNext = true;
  currentEl.textContent = current;
}

function equals() {
  if (current === 'Error') return;
  calculate();
}
document.querySelector('.buttons').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.num) inputDigit(btn.dataset.num);
  else if (btn.dataset.op) chooseOperator(btn.dataset.op);
  else {
    switch (btn.dataset.action) {
      case 'clear': clearAll(); break;
      case 'backspace': backspace(); break;
      case 'percent': percent(); break;
      case 'decimal': inputDecimal(); break;
      case 'equals': equals(); break;
    }
  }
});
document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
  else if (['+', '-', '*', '/'].includes(e.key)) { e.preventDefault(); chooseOperator(e.key); }
  else if (e.key === '.') inputDecimal();
  else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); equals(); }
  else if (e.key === 'Backspace') backspace();
  else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') clearAll();
  else if (e.key === '%') percent();
});

updateDisplay();