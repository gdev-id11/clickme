let count = 0;

const counter = document.getElementById("counter");
const box = document.getElementById("box");

box.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});