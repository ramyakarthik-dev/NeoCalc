const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    if (value === "C") {
      currentInput = "";
      display.textContent = "0";
      return;
    }

    if (value === "BACKSPACE") {
      currentInput = currentInput.slice(0, -1);
      display.textContent = currentInput || "0";
      return;
    }

    if (value === "Nextpage") {
      window.location.href = "nextpage.html";
      return;
    }

    if (value === "=") {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = "Error";
      }
      display.textContent = currentInput;
      return;
    }

    currentInput += value;
    display.textContent = currentInput;
  });
});