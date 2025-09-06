const numberBtn = document.querySelectorAll(".number-btn");
const display = document.querySelector("#display");
const add = document.querySelector("#add");
const multiply = document.querySelector("#multiply");
const percent = document.querySelector("#percent");
const clear = document.querySelector("#clear");
const divide = document.querySelector("#divide");
const subtract = document.querySelector("#subtract");

numberBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    display.value += btn.textContent.trim();
  });
});

add.addEventListener("click", () => {
  display.value += "+";
});

subtract.addEventListener("click", () => {
  display.value += "-";
});

divide.addEventListener("click", () => {
  display.value += "/";
});

multiply.addEventListener("click", () => {
  display.value += "*";
});

clear.addEventListener("click", () => {
  display.value = "";
});

percent.addEventListener("click", () => {
  display.value = "%";
});

equals.addEventListener("click", () => {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
});
