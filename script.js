const slider = document.querySelector("[data-lengthSlider]");
const lengthNumber = document.querySelector("[data-lengthNumber]");
const display = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const indicator = document.querySelector("[dataindicator]");
const generateBtn = document.querySelector(".generateButton");

const checkboxes = document.querySelectorAll("input[type=checkbox]");
const upper = document.querySelector("#uppercase");
const lower = document.querySelector("#lowercase");
const number = document.querySelector("#numbers");
const symbol = document.querySelector("#symbols");

const symbols = "~!@#$%^&*()_+=<>?/";

let passwordLength = 10;
let password = "";

function setIndicator(color) {
  indicator.style.background = color;
  indicator.style.boxShadow = `0 0 10px ${color}`;
}

function random(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function genUpper() {
  return String.fromCharCode(random(65, 91));
}

function genLower() {
  return String.fromCharCode(random(97, 123));
}

function genNumber() {
  return random(0, 10);
}

function genSymbol() {
  return symbols[random(0, symbols.length)];
}

slider.addEventListener("input", e => {
  passwordLength = e.target.value;
  lengthNumber.innerText = passwordLength;
});

copyBtn.addEventListener("click", async () => {
  if (!display.value) return;
  await navigator.clipboard.writeText(display.value);
  copyMsg.innerText = "Copied";
  copyMsg.classList.add("active");
  setTimeout(() => copyMsg.classList.remove("active"), 2000);
});

generateBtn.addEventListener("click", () => {
  let funcs = [];
  if (upper.checked) funcs.push(genUpper);
  if (lower.checked) funcs.push(genLower);
  if (number.checked) funcs.push(genNumber);
  if (symbol.checked) funcs.push(genSymbol);

  if (funcs.length === 0) return;

  password = "";

  for (let i = 0; i < passwordLength; i++) {
    const randFunc = funcs[random(0, funcs.length)];
    password += randFunc();
  }

  display.value = password;

  if (passwordLength >= 10 && funcs.length >= 3) {
    setIndicator("#d4af37");
  } else if (passwordLength >= 6) {
    setIndicator("#ffaa00");
  } else {
    setIndicator("#ff4d4d");
  }
});
