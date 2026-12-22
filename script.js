let current = '0';
let expression = '';

const currentEl = document.getElementById('current');
const historyEl = document.getElementById('history');

function updateDisplay() {
  currentEl.textContent = current;
  historyEl.textContent = expression
    .replace(/\*/g, ' × ')
    .replace(/\//g, ' ÷ ')
    .replace(/\+/g, ' + ')
    .replace(/-/g, ' − ');
}

function appendNumber(num) {
  if (num === '.' && current.includes('.')) return;
  if (current === '0' && num !== '.') {
    current = num;
  } else {
    current += num;
  }
  updateDisplay();
}

function appendOperator(op) {
  expression += current + op;
  current = '0';
  updateDisplay();
}

function clearAll() {
  current = '0';
  expression = '';
  updateDisplay();
}

function toggleSign() {
  if (current === '0') return;
  current = current.startsWith('-') ? current.slice(1) : '-' + current;
  updateDisplay();
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay();
}

function calculate() {
  try {
    const full = expression + current;
    const result = Function('"use strict";return (' + full + ')')();
    historyEl.textContent = full
      .replace(/\*/g, ' × ')
      .replace(/\//g, ' ÷ ')
      .replace(/\+/g, ' + ')
      .replace(/-/g, ' − ');
    current = Number.isInteger(result) ? String(result) : String(parseFloat(result.toFixed(6)));
    currentEl.textContent = current;
    expression = '';
  } catch {
    current = 'Error';
    updateDisplay();
  }
}
